import React, { useState } from 'react';
import './App.css';
// Importations Firebase
import { initializeApp } from "firebase/app";
import { getFirestore, collection, addDoc } from "firebase/firestore";

// --- CONFIGURATION FIREBASE AVEC TES CLÉS ---
const firebaseConfig = {
  apiKey: "AIzaSyBFlqD3mAw4RWd0jDLEnOk1GD7IcIxunlI",
  authDomain: "test-majordhom.firebaseapp.com",
  projectId: "test-majordhom",
  storageBucket: "test-majordhom.firebasestorage.app",
  messagingSenderId: "533305917248",
  appId: "1:533305917248:web:6f725b3bd2556ba6e984a5",
  measurementId: "G-JKWSCFS4TY"
};

// Initialisation de Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

function App() {
  // États du formulaire
  const [civilite, setCivilite] = useState('M.');
  const [nom, setNom] = useState('');
  const [prenom, setPrenom] = useState('');
  const [email, setEmail] = useState('');
  const [tel, setTel] = useState('');
  const [objet, setObjet] = useState('Demande de visite');
  const [message, setMessage] = useState('');
  
  // États pour les disponibilités
  const [dispos, setDispos] = useState([]);
  const [jour, setJour] = useState('Lundi');
  const [heure, setHeure] = useState('09h');
  const [minute, setMinute] = useState('00');

  // Ajouter une dispo à la liste
  const ajouterDispo = () => {
    const nouveauCreneau = `${jour} à ${heure}${minute}`;
    if (!dispos.includes(nouveauCreneau)) {
      setDispos([...dispos, nouveauCreneau]);
    }
  };

  // Supprimer une dispo
  const supprimerDispo = (indexASupprimer) => {
    setDispos(dispos.filter((_, index) => index !== indexASupprimer));
  };

  // FONCTION D'ENVOI AU CLOUD (FIREBASE)
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      // Enregistrement dans la collection "contacts"
      await addDoc(collection(db, "contacts"), {
        civilite,
        nom,
        prenom,
        email,
        tel,
        objet,
        message,
        dispos,
        dateEnvoi: new Date().toLocaleString()
      });
      
      alert("Message envoyé avec succès !");
      
      // Réinitialisation du formulaire
      setNom(''); setPrenom(''); setEmail(''); setTel(''); setMessage(''); setDispos([]);
      
    } catch (error) {
      console.error("Erreur Firebase:", error);
      alert("Erreur lors de l'envoi.");
    }
  };

  return (
    <div className="container">
      <div className="form-card">
        <h1>Contactez l'agence</h1>
        
        <form onSubmit={handleSubmit}>
          {/* COORDONNÉES */}
          <div className="section-title">Vos coordonnées</div>
          <div className="radio-group">
            <label><input type="radio" value="Mme" checked={civilite === 'Mme'} onChange={(e) => setCivilite(e.target.value)} /> Mme</label>
            <label><input type="radio" value="M." checked={civilite === 'M.'} onChange={(e) => setCivilite(e.target.value)} /> M.</label>
          </div>

          <div className="row">
            <div className="input-group">
              <label>Nom</label>
              <input type="text" value={nom} onChange={(e) => setNom(e.target.value)} placeholder="Nom" required />
            </div>
            <div className="input-group">
              <label>Prénom</label>
              <input type="text" value={prenom} onChange={(e) => setPrenom(e.target.value)} placeholder="Prénom" required />
            </div>
          </div>

          <div className="input-group">
            <label>Adresse mail</label>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="votre@email.com" required />
          </div>

          <div className="input-group">
            <label>Téléphone</label>
            <input type="tel" value={tel} onChange={(e) => setTel(e.target.value)} placeholder="06 00 00 00 00" />
          </div>

          {/* MESSAGE */}
          <div className="section-title">Votre message</div>
          <div className="radio-group">
            {['Demande de visite', 'Être rappelé.e', 'Plus de photos'].map((opt) => (
              <label key={opt}>
                <input type="radio" value={opt} checked={objet === opt} onChange={(e) => setObjet(e.target.value)} /> {opt}
              </label>
            ))}
          </div>
          <textarea 
            value={message} 
            onChange={(e) => setMessage(e.target.value)} 
            placeholder="Votre message..." 
            rows="3"
          ></textarea>

          {/* DISPONIBILITÉS */}
          <div className="section-title">Disponibilités pour une visite</div>
          <div className="dispo-controls">
            <select value={jour} onChange={(e) => setJour(e.target.value)}>
              <option>Lundi</option><option>Mardi</option><option>Mercredi</option><option>Jeudi</option><option>Vendredi</option>
            </select>
            <select value={heure} onChange={(e) => setHeure(e.target.value)}>
              <option>09h</option><option>10h</option><option>11h</option><option>12h</option><option>14h</option><option>15h</option><option>16h</option><option>17h</option>
            </select>
            <select value={minute} onChange={(e) => setMinute(e.target.value)}>
              <option>00</option><option>15</option><option>30</option><option>45</option>
            </select>
            <button type="button" className="add-dispo-btn" onClick={ajouterDispo}>AJOUTER DISPO</button>
          </div>

          <div className="dispo-tags">
            {dispos.map((item, index) => (
              <div key={index} className="tag">
                {item} <span onClick={() => supprimerDispo(index)}>×</span>
              </div>
            ))}
          </div>

          <button type="submit" className="submit-btn">ENVOYER</button>
        </form>
      </div>
    </div>
  );
}

export default App;