import { Header } from '../../../components/Header';
import { AboutContent } from '../../../content/AboutContent';

export const dynamic = 'force-static';

type AboutPageProps = {
  params: Promise<{ locale: string }>;
};

export default async function AboutPage({ params }: AboutPageProps) {
  const { locale } = await params;

  return (
    <main className="app">
      <Header locale={locale} />
      <AboutContent locale={locale} />
    </main>
  );
}
