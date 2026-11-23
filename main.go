package main

import (
	"encoding/json"
	"fmt"
	"html/template"
	"log"
	"net/http"
	"net/mail"
	"os"
	"strings"
	"sync"
	"time"
)

var (
	tmpl      *template.Template
	messageMu sync.Mutex
)

// Réponse envoyée au navigateur
type Reponse struct {
	Success bool   `json:"success"`
	Message string `json:"message"`
}

// Gestion de la page principale
func pageAccueil(w http.ResponseWriter, r *http.Request) {
	if r.URL.Path != "/" {
		http.NotFound(w, r)
		return
	}

	err := tmpl.Execute(w, nil)
	if err != nil {
		log.Println("Erreur d'affichage :", err)
		http.Error(w, "Erreur serveur", http.StatusInternalServerError)
	}
}

// Envoi d'une réponse JSON
func repondreJSON(w http.ResponseWriter, statut int, message string, success bool) {
	w.Header().Set("Content-Type", "application/json; charset=utf-8")
	w.WriteHeader(statut)

	json.NewEncoder(w).Encode(Reponse{
		Success: success,
		Message: message,
	})
}

// Gestion du formulaire de contact
func formulaireContact(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		w.Header().Set("Allow", http.MethodPost)
		repondreJSON(w, http.StatusMethodNotAllowed, "Méthode non autorisée.", false)
		return
	}

	// Limitation de la taille des données reçues
	r.Body = http.MaxBytesReader(w, r.Body, 16*1024)

	err := r.ParseForm()
	if err != nil {
		repondreJSON(w, http.StatusBadRequest, "Données invalides.", false)
		return
	}

	// Récupération des informations
	nom := strings.TrimSpace(r.FormValue("name"))
	email := strings.TrimSpace(r.FormValue("email"))
	sujet := strings.TrimSpace(r.FormValue("subject"))
	message := strings.TrimSpace(r.FormValue("message"))

	// Vérification des champs
	if nom == "" || email == "" || sujet == "" || message == "" {
		repondreJSON(w, http.StatusBadRequest, "Tous les champs sont obligatoires.", false)
		return
	}

	if len(nom) > 100 || len(email) > 254 ||
		len(sujet) > 150 || len(message) > 5000 {
		repondreJSON(w, http.StatusBadRequest, "Un ou plusieurs champs sont trop longs.", false)
		return
	}

	// Vérification de l'adresse email
	adresse, err := mail.ParseAddress(email)

	if err != nil || adresse.Address != email ||
		!strings.Contains(email, "@") ||
		!strings.Contains(email, ".") ||
		strings.ContainsAny(email, "\r\n") {
		repondreJSON(w, http.StatusBadRequest, "Adresse email invalide.", false)
		return
	}

	// Vérification supplémentaire des caractères de contrôle
	if strings.ContainsAny(nom+sujet+message, "\x00") {
		repondreJSON(w, http.StatusBadRequest, "Caractères non autorisés.", false)
		return
	}

	// Enregistrement du message
	messageMu.Lock()
	defer messageMu.Unlock()

	fichier, err := os.OpenFile(
		"docs/messages.txt",
		os.O_APPEND|os.O_CREATE|os.O_WRONLY,
		0600,
	)

	if err != nil {
		log.Println("Erreur de création du fichier :", err)
		repondreJSON(w, http.StatusInternalServerError, "Impossible d'enregistrer le message.", false)
		return
	}

	defer fichier.Close()

	// Protection contre les injections de lignes dans le fichier
	nettoyer := func(texte string) string {
		texte = strings.ReplaceAll(texte, "\r", " ")
		texte = strings.ReplaceAll(texte, "\n", " ")
		return texte
	}

	contenu := fmt.Sprintf(
		"========================================\nDate : %s\nNom : %s\nEmail : %s\nSujet : %s\nMessage :\n%s\n\n",
		time.Now().Format("02/01/2006 à 15:04:05"),
		nettoyer(nom),
		nettoyer(email),
		nettoyer(sujet),
		nettoyer(message),
	)

	_, err = fichier.WriteString(contenu)

	if err != nil {
		log.Println("Erreur d'enregistrement :", err)
		repondreJSON(w, http.StatusInternalServerError, "Une erreur est survenue lors de l'enregistrement.", false)
		return
	}

	log.Println("Nouveau message reçu de :", email)

	repondreJSON(w, http.StatusOK, "Ton message a bien été envoyé ! Merci pour ton contact.", true)
}

func main() {
	// Chargement du template HTML
	var err error

	tmpl, err = template.ParseFiles("templates/index.html")
	if err != nil {
		log.Fatal("Erreur de chargement HTML :", err)
	}

	// Fichiers statiques
	http.Handle(
		"/static/",
		http.StripPrefix("/static/", http.FileServer(http.Dir("static"))),
	)

	// Routes
	http.HandleFunc("/", pageAccueil)
	http.HandleFunc("/contact", formulaireContact)

	// Démarrage du serveur
	// Démarrage du serveur
	log.Println("Portfolio disponible sur le port 8080")
	log.Fatal(http.ListenAndServe(":8080", nil))
}
