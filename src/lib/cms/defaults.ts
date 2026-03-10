export const DEFAULT_AUTHOR_IMAGES: Record<string, string> = {
  'Elara West':
    'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80',
  'Marcus Reid':
    'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
  'Priya Sharma':
    'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=200&q=80',
  'Leo Nakamura':
    'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=200&q=80',
};

export function buildAuthorBio(author: string, role: string) {
  return `${author} is the ${role} at Vertex Studio, focused on building high-clarity brands and digital experiences.`;
}
