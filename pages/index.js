import Head from 'next/head';
import Layout, { siteTitle } from '../components/layout';
import utilStyles from '../styles/utils.module.css';
 
export default function Home() {
  return (
    <Layout home>
      <Head>
        <title>{siteTitle}</title>
      </Head>
      <section className={utilStyles.headingMd}>
        <p>My name is Liandrei Lumba, and I'm a third-year IT student.</p>

        <p><b>When you think about a "perfect" website, are you more drawn to how it (UI/UX, animations, layouts) or how it (databases, user authentication, logic)? Explain why.</b></p>

        <p>I prefer websites with clean, modern designs and smooth animations. A good UI and layout make a site more enjoyable and give a strong first impression.</p>   
        
        <p><b>Are there specific technologies or frameworks you are eager to learn (e.g., React, Tailwind CSS, Node.js, Next.js)?</b></p>
        
        <p>RI’m currently focused on learning Tailwind CSS because it helps build clean, consistent, and responsive layouts faster with less custom CSS.</p>
        
        <p><b>What is one specific feature you’ve seen on a modern website that you’ve always wondered how to build?</b></p>
        
        <p>I’m also interested in scroll animations, where elements fade or slide in while scrolling. It makes sites feel interactive and modern, and I want to learn how to build that.</p>

        <p>
          (This is a sample website - you’ll be building a site like this on{' '}
          <a href="https://nextjs.org/learn">our Next.js tutorial</a>.)
        </p>
      </section>
    </Layout>
  );
}