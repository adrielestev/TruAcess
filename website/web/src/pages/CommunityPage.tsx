import { Link } from 'react-router-dom';
import { Header } from '../components/Header';
import { IconHeart, IconMapPin, IconMessageCircle, IconUsers } from '../components/Icons';
import { useAuth } from '../context/AuthContext';
import { SocialPage } from './SocialPage';

export function CommunityPage() {
  const { user, loading } = useAuth();

  if (user) return <SocialPage />;

  return (
    <div className="community-intro-page">
      <Header />
      <main className="community-intro">
        <section className="community-intro-hero">
          <p className="eyebrow">COMUNIDADE TRUACESS</p>
          <h1>Experiências de viagem que ajudam todo mundo a planejar melhor.</h1>
          <p className="community-intro-lead">
            Um espaço para pessoas viajantes compartilharem vivências, descobrirem lugares e trocarem
            informações úteis sobre acessibilidade.
          </p>
          <div className="community-intro-actions">
            <Link to="/register" className="community-intro-primary">Criar minha conta</Link>
            <Link to="/login" className="community-intro-secondary">Já tenho uma conta</Link>
          </div>
          <p className="community-intro-note">
            {loading ? 'Verificando sua conta…' : 'Entre ou crie uma conta para participar e acessar o feed.'}
          </p>
        </section>

        <section className="community-intro-details" aria-labelledby="community-intro-details-title">
          <div className="community-intro-details-heading">
            <p className="eyebrow">DEPOIS DO LOGIN</p>
            <h2 id="community-intro-details-title">O que você pode fazer na comunidade</h2>
          </div>
          <div className="community-intro-cards">
            <article>
              <span><IconMapPin width={22} height={22} /></span>
              <h3>Compartilhar experiências</h3>
              <p>Publique relatos com fotos ou vídeos, indique o local visitado e acrescente hashtags.</p>
            </article>
            <article>
              <span><IconHeart width={22} height={22} /></span>
              <h3>Interagir com viajantes</h3>
              <p>Curta publicações, deixe comentários e acompanhe perfis com interesses em comum.</p>
            </article>
            <article>
              <span><IconUsers width={22} height={22} /></span>
              <h3>Encontrar ideias e pessoas</h3>
              <p>Explore o feed e descubra sugestões e experiências compartilhadas pela comunidade.</p>
            </article>
          </div>
          <p className="community-intro-footer">
            Você escolhe o que publicar e pode definir a privacidade de cada publicação.
            <IconMessageCircle width={18} height={18} />
          </p>
        </section>
      </main>
    </div>
  );
}
