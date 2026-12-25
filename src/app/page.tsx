import CopyMail from "@/components/CopyMail";
import SceneCanvas from "@/components/SceneCanvas";
import { facts, jobs, principles, profile, stack } from "@/data/content";

const ext = { target: "_blank", rel: "noreferrer" };

/** data-step: пока шаг на экране, частицы держат названную в нём фигуру. */
export default function Page() {
  return (
    <div className="site">
      <a className="skip" href="#main">
        К содержанию
      </a>
      <SceneCanvas />
      <header className="top">
        <nav aria-label="Разделы">
          <a href="#about">О себе</a>
          <a href="#experience">Опыт</a>
          <a href="#skills">Стек</a>
          <a href="#contact">Контакты</a>
        </nav>
      </header>

      <main id="main">
        <section className="step step--hero" data-step="name">
          <h1>
            {profile.name.split(" ").map((w) => (
              <span key={w}>{w} </span>
            ))}
          </h1>
          <div className="hero">
            <p className="lead">
              Fullstack-разработчик с&nbsp;фокусом на&nbsp;фронтенд: React, Next.js и&nbsp;производительность. Делаю
              интерфейсы, которые ощущаются так, как выглядят.
            </p>
            <div className="actions">
              <a className="btn" href="#contact">
                Связаться
              </a>
              <a className="btn btn--line" href="#experience">
                Опыт
              </a>
            </div>
            <p className="status">Открыт к&nbsp;офферам. Москва, удалённо.</p>
          </div>
        </section>

        <section id="about">
          <div className="step" data-step="laptop">
            <div className="text">
              <h2>Разработчик, который любит, когда всё работает быстро</h2>
              <p>
                Middle Fullstack Developer с&nbsp;фокусом на&nbsp;фронтенд. Три с&nbsp;половиной года в&nbsp;продакшне:
                от&nbsp;первых коммерческих лендингов до&nbsp;работы в&nbsp;команде медиа-продукта Сми2.
              </p>
              <p>
                Основной стек: React, Next.js, TypeScript, Node.js, NestJS. Люблю работу с&nbsp;рендерингом
                и&nbsp;производительностью: замеры, профайлер, а&nbsp;не&nbsp;догадки. Сильные стороны&nbsp;— SSR/SSG, сложные
                списки и&nbsp;состояния, архитектура компонентов.
              </p>
              <p>Читаю английские доки и&nbsp;PR-ревью свободно. Работаю удалённо.</p>
              <dl className="facts">
                {facts.map((f) => (
                  <div key={f.value}>
                    <dt>{f.value}</dt>
                    <dd>{f.label}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          <div className="step" data-step="gauge">
            <ul className="text principles">
              {principles.map((p) => (
                <li key={p.title}>
                  <h3>{p.title}</h3>
                  <p>{p.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="experience">
          <h2 className="chapter">Опыт, который можно измерить в&nbsp;цифрах</h2>
          {jobs.map((j) => (
            <div key={j.company}>
              <article className="step" data-step={j.figure}>
                <div className="text">
                  <h3 className="big">{j.company}</h3>
                  <p className="role">
                    {j.role}
                    <br />
                    {j.period}
                  </p>
                  <p>{j.summary}</p>
                  {j.points.length > 0 && (
                    <ul className="points">
                      {j.points.map((p) => (
                        <li key={p}>{p}</li>
                      ))}
                    </ul>
                  )}
                  {j.company === "Фриланс" && (
                    <a className="link" href={profile.portfolio} {...ext}>
                      Портфолио на fl.ru
                    </a>
                  )}
                </div>
              </article>
              {j.study && (
                <article className="step step--short" data-step={j.study.figure}>
                  <div className="text">
                    <h3 className="mid">{j.study.title}</h3>
                    <p>{j.study.text}</p>
                  </div>
                </article>
              )}
            </div>
          ))}
        </section>

        <section className="step step--stack" id="skills" data-step="galaxy">
          <h2>Инструменты, которыми пользуюсь каждый день</h2>
          <ul className="groups">
            {stack.map((g) => (
              <li key={g.title}>
                <h3>{g.title}</h3>
                <p>{g.items.join(", ")}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="step step--contact" id="contact" data-step="plane">
          <div className="text">
            <h2>Давайте построим что-нибудь вместе</h2>
            <p>
              Открыт к&nbsp;офферам на&nbsp;Middle Fullstack, проектной занятости и&nbsp;фрилансу. Отвечаю в&nbsp;течение дня.
            </p>
            <div className="actions">
              <a className="btn" href={profile.telegramUrl} {...ext}>
                Написать в Telegram
              </a>
              <CopyMail />
            </div>
            <p className="links">
              <a className="link" href={`mailto:${profile.email}`}>
                {profile.email}
              </a>
              <a className="link" href={profile.github} {...ext}>
                GitHub
              </a>
              <a className="link" href={profile.portfolio} {...ext}>
                fl.ru
              </a>
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}
