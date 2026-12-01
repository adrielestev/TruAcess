import { Link } from 'react-router-dom';
import { Header } from '../components/Header';
import { IconCamera, IconHeart, IconMapPin, IconMessageCircle, IconUsers } from '../components/Icons';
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
          <div className="community-intro-copy">
            <p className="eyebrow">COMUNIDADE TRUACESS</p>
            <h1>Experiências reais ajudam a viajar com mais autonomia.</h1>
            <p className="community-intro-lead">
              Compartilhe relatos, fotos e dicas sobre locais acessíveis. Descubra pessoas com interesses
              semelhantes e encontre informações úteis para planejar sua próxima viagem.
            </p>
            <div className="community-intro-actions">
              <Link to="/register" className="community-intro-primary">Criar minha conta</Link>
              <Link to="/login" className="community-intro-secondary">Já tenho uma conta</Link>
            </div>
            <p className="community-intro-note">
              {loading ? 'Verificando sua conta…' : 'Entre ou crie uma conta para participar e acessar o feed.'}
            </p>
          </div>
          <div className="community-intro-preview" aria-label="Resumo da comunidade">
            <div className="community-preview-top">
              <span className="community-preview-avatar">TA</span>
              <div><strong>TruAcess em viagem</strong><small>Experiência compartilhada</small></div>
            </div>
            <div className="community-preview-photo"><IconCamera width={34} height={34} /><span>Foto do local</span></div>
            <p>“Conte como foi o acesso, o atendimento e quais recursos realmente funcionaram.”</p>
            <div className="community-preview-actions"><span><IconHeart width={18} height={18} /> Curtir</span><span><IconMessageCircle width={18} height={18} /> Comentar</span></div>
          </div>
        </section>

        <section className="community-intro-stats" aria-label="Possibilidades da comunidade">
          <div><strong>Compartilhe</strong><span>fotos, vídeos e relatos</span></div>
          <div><strong>Conheça</strong><span>outros viajantes</span></div>
          <div><strong>Planeje</strong><span>sua próxima viagem</span></div>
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
            <article>
              <span><IconCamera width={22} height={22} /></span>
              <h3>Publicar fotos e vídeos</h3>
              <p>Mostre como é a entrada, o ambiente interno e os recursos disponíveis no local visitado.</p>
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
