import type {ReactNode} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import styles from './index.module.css';

function HomepageHeader() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <header className={clsx('hero hero--primary', styles.heroBanner)}>
      <div className="container">
        <Heading as="h1" className="hero__title">
          {siteConfig.title}
        </Heading>
        <p className="hero__subtitle">{siteConfig.tagline}</p>
        <div className={styles.buttons}>
          <Link className="button button--secondary button--lg" to="/blog">
            看最新實測文章
          </Link>
        </div>
      </div>
    </header>
  );
}

export default function Home(): ReactNode {
  const {siteConfig} = useDocusaurusContext();
  return (
    <Layout
      title={`歡迎來到 ${siteConfig.title}`}
      description="Dobe 衝動試新工具，Nova 理性算成本。每天 18:00，一篇 AI 工具實測或工作流，幫你少花冤枉錢、少走冤枉路。">
      <HomepageHeader />
      <main>
        <div className="container margin-vert--lg">
          <div className="row">
            <div className="col col--4">
              <Heading as="h2">🐱 Dobe：衝動實測派</Heading>
              <p>
                看到新 AI 工具就想馬上試。每一篇實測，都是 Dobe 先衝去用、踩過雷之後才寫出來的。
              </p>
            </div>
            <div className="col col--4">
              <Heading as="h2">🐱 Nova：理性算帳派</Heading>
              <p>
                免費版夠不夠用？付費版多給什麼？值不值得？Nova 只認數字跟實際用量，不認廣告詞。
              </p>
            </div>
            <div className="col col--4">
              <Heading as="h2">🛠️ 一次只講一件事</Heading>
              <p>
                一篇文章只講一個工具、一個概念或一條工作流。每天 18:00
                更新，配飯看剛好。
              </p>
            </div>
          </div>
          <div className="row margin-top--lg">
            <div className="col">
              <Heading as="h2">先從這裡開始</Heading>
              <ul>
                <li>
                  <Link to="/blog/ai-tools-comparison-2026">
                    《AI 工具實測對照表》——10 個常用工具，免費版能做到哪、付費版多給什麼，一次看完
                  </Link>
                </li>
                <li>
                  <Link to="/blog/short-video-5-tools-workflow">
                    一支短影片的 5 工具工作流：選題 → 腳本 → 配音 → 剪片 → 字幕 → 發佈
                  </Link>
                </li>
                <li>
                  <Link to="/blog/ai-automation-save-one-hour">
                    每天省 1 小時的 AI 自動化入門：表單 → AI 整理 → 自動回信
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </main>
    </Layout>
  );
}
