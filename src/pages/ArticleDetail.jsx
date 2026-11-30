import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import api from '../services/api';

export default function ArticleDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchOne() {
      try {
        const res = await api.get(`/articles/${id}`);
        setArticle(res.data);
      } catch (err) {
        setArticle(null); // 404 ou serveur éteint → "introuvable"
      } finally {
        setLoading(false);
      }
    }
    fetchOne();
  }, [id]);

  const handleDelete = async () => {
    if (!window.confirm('Supprimer cet article ?')) return;
    try {
      await api.delete(`/articles/${id}`);
      navigate('/articles');
    } catch (err) {
      alert('Suppression impossible : serveur injoignable.');
    }
  };

  if (loading) return <p>Chargement...</p>;
  if (!article) return <p>Article introuvable.</p>;

  return (
    <article style={{ background: 'white', padding: '24px', borderRadius: '12px' }}>
      <span className="badge">{article.categorie}</span>
      <h1>{article.titre}</h1>
      <p>{article.contenu}</p>
      <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
        <Link to="/articles">&larr; Retour à la liste</Link>
        <button onClick={handleDelete} style={{ background: '#dc2626', color: 'white' }}>
          Supprimer
        </button>
      </div>
    </article>
  );
}