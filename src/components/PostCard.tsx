import React from 'react';
import { Calendar, Tag } from 'lucide-react';

interface PostCardProps {
  title: string;
  date: string;
  tags?: string[];
  slug: string;
  image?: string;
}

export default function PostCard({ title, date, tags, slug, image }: PostCardProps) {
  return (
    <a 
      href={`/blog/${slug}`}
      className="block bg-slate-900 border border-slate-800 rounded hover:border-slate-700 transition-colors p-6"
    >
      {image && (
        <div className="mb-4 rounded overflow-hidden">
          <img src={image} alt={title} className="w-full h-48 object-cover" />
        </div>
      )}
      <h3 className="text-xl font-normal text-slate-100 mb-3">
        {title}
      </h3>
      <div className="flex items-center gap-4 text-sm text-slate-400 mb-3">
        <div className="flex items-center gap-2">
          <Calendar size={14} />
          <span className="font-mono">{date}</span>
        </div>
      </div>
      {tags && tags.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {tags.map((tag) => (
            <span 
              key={tag}
              className="text-xs px-2 py-1 bg-slate-800 text-slate-400 rounded font-mono"
            >
              {tag}
            </span>
          ))}
        </div>
      )}
    </a>
  );
}