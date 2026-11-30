import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

export default function ArticleCreate() {
  const [titre, setTitre] = useState('');
  const [categorie, setCategorie] = useState('Architecture');
  const [contenu, setContenu] = useState('');
  const [erreur, setErreur] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault(); // Empêche le rechargement HTML du formulaire
    if (!titre.trim() || !contenu.trim()) {
      setErreur('Veuillez saisir un titre et un contenu.');
      return;
    }

    try {
      setErreur('');
      setSubmitting(true);

      // 1. Envoie le nouvel article au serveur Express via POST
      await api.post('/articles', { titre, categorie, contenu });

      // 2. Redirige instantanément vers la liste (qui rechargera les articles via GET)
      navigate('/articles');
    } catch (err) {
      setErreur("Impossible d'enregistrer l'article sur le serveur Express.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      style={{
        maxWidth: '580px',
        margin: '0 auto',
        background: 'white',
        padding: '26px',
        borderRadius: '12px',
        border: '1px solid #e2e8f0'
      }}
    >
      <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '16px' }}>
        Publier un Nouvel Article
      </h2>

      {erreur && (
        <p
          style={{
            background: '#fef2f2',
            color: '#b91c1c',
            padding: '10px',
            borderRadius: '6px',
            marginBottom: '12px'
          }}
        >
          {erreur}
        </p>
      )}

      <form
        onSubmit={handleSubmit}
        style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}
      >
        <div>
          <label
            htmlFor="titre"
            style={{ display: 'block', fontWeight: 'bold', fontSize: '0.85rem', marginBottom: '4px' }}
          >
            Titre
          </label>
          <input
            id="titre"
            type="text"
            value={titre}
            onChange={(e) => setTitre(e.target.value)}
            placeholder="Ex. Architecture REST avec Express"
            style={{
              width: '100%',
              padding: '10px',
              borderRadius: '6px',
              border: '1px solid #cbd5e1'
            }}
          />
        </div>

        <div>
          <label
            htmlFor="categorie"
            style={{ display: 'block', fontWeight: 'bold', fontSize: '0.85rem', marginBottom: '4px' }}
          >
            Catégorie
          </label>
          <select
            id="categorie"
            value={categorie}
            onChange={(e) => setCategorie(e.target.value)}
            style={{
              width: '100%',
              padding: '10px',
              borderRadius: '6px',
              border: '1px solid #cbd5e1'
            }}
          >
            <option value="Architecture">Architecture</option>
            <option value="Front-End">Front-End</option>
            <option value="Back-End">Back-End</option>
            <option value="Cybersécurité">Cybersécurité</option>
          </select>
        </div>

        <div>
          <label
            htmlFor="contenu"
            style={{ display: 'block', fontWeight: 'bold', fontSize: '0.85rem', marginBottom: '4px' }}
          >
            Contenu
          </label>
          <textarea
            id="contenu"
            rows="4"
            value={contenu}
            onChange={(e) => setContenu(e.target.value)}
            placeholder="Rédigez le contenu de l'article..."
            style={{
              width: '100%',
              padding: '10px',
              borderRadius: '6px',
              border: '1px solid #cbd5e1'
            }}
          />
        </div>

        <button type="submit" className="btn-primary" disabled={submitting}>
          {submitting ? 'Publication en cours...' : 'Publier'}
        </button>
      </form>
    </section>
  );
}