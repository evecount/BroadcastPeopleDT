import { MetadataRoute } from 'next';
import { getFirebaseAdmin } from '@/lib/firebase/admin';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://broadcast-people.web.app'; // Replace with actual production URL

  // Core static routes
  const routes = [
    '',
    '/protocol',
    '/creators',
    '/onboarding',
    '/faq',
    '/partnerships',
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date().toISOString(),
    changeFrequency: 'weekly' as const,
    priority: route === '' ? 1 : 0.8,
  }));

  // Dynamic Model Profiles
  let modelRoutes: any[] = [];
  try {
    const { db } = getFirebaseAdmin();
    const modelsSnapshot = await db.collection('models').get();
    
    modelRoutes = modelsSnapshot.docs.map((doc) => ({
      url: `${baseUrl}/creators/${doc.id}`,
      lastModified: new Date().toISOString(),
      changeFrequency: 'daily' as const,
      priority: 0.6,
    }));
  } catch (error) {
    console.error("Sitemap generation error (Firestore):", error);
    // Fallback if firestore admin is not available during build
  }

  return [...routes, ...modelRoutes];
}
