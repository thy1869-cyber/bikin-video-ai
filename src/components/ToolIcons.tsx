import React from 'react';
import type { AiToolItem } from '../data/portfolioData';

interface IconProps {
  className?: string;
}

export function ToolBrandIcon({
  id,
  className = 'w-6 h-6',
}: {
  id: AiToolItem['id'];
  className?: string;
}) {
  switch (id) {
    case 'runway':
      return (
        <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
          <rect x="2" y="2" width="24" height="24" rx="6" stroke="currentColor" strokeWidth="1.75" />
          <path
            d="M8.5 19.5V8.5H14.5C16.7 8.5 18 9.8 18 11.8C18 13.5 16.9 14.7 15.1 15L18.8 19.5H15.8L12.5 15.3H11V19.5H8.5ZM11 13.1H14.1C15.1 13.1 15.6 12.6 15.6 11.8C15.6 11 15.1 10.6 14.1 10.6H11V13.1Z"
            fill="currentColor"
          />
        </svg>
      );
    case 'kling':
      return (
        <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
          <path
            d="M6 7.5L12.5 14L6 20.5V7.5Z"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
          <path
            d="M22 6.5L13.5 14L22 21.5"
            stroke="currentColor"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="19.5" cy="14" r="2" fill="currentColor" />
        </svg>
      );
    case 'veo':
      return (
        <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
          <path
            d="M5 7.5L12.4 20.5H15.6L23 7.5"
            stroke="currentColor"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="14" cy="9.5" r="2.2" fill="currentColor" />
        </svg>
      );
    case 'midjourney':
      return (
        <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
          <path
            d="M6.5 19.5C10.5 16.5 13 11.5 13.5 6C16.2 9.5 17.5 14.5 16.5 19.5"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M14.5 9.5C18.5 11.5 21 15.2 21.5 19.5"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
          />
          <path
            d="M4.5 21.5C8 20.3 11.5 20.3 14 21.5C16.5 22.7 20 22.7 23.5 21.5"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'sora':
      return (
        <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
          <circle cx="14" cy="14" r="9.5" stroke="currentColor" strokeWidth="1.75" />
          <path
            d="M8.5 15.5C9.5 12 12.2 10.5 15.2 11.2C18.2 11.9 19.5 14.5 18.8 17.2"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
          />
          <path
            d="M11 8.5C14.5 7.5 18.2 9.2 19.5 12.5"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'premiere':
      return (
        <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
          <rect x="2.5" y="2.5" width="23" height="23" rx="5.5" stroke="currentColor" strokeWidth="1.75" />
          <text
            x="14"
            y="18.2"
            textAnchor="middle"
            fill="currentColor"
            fontSize="11.5"
            fontWeight="700"
            fontFamily="Plus Jakarta Sans, sans-serif"
          >
            Pr
          </text>
        </svg>
      );
    case 'aftereffects':
      return (
        <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
          <rect x="2.5" y="2.5" width="23" height="23" rx="5.5" stroke="currentColor" strokeWidth="1.75" />
          <text
            x="14"
            y="18.2"
            textAnchor="middle"
            fill="currentColor"
            fontSize="11.5"
            fontWeight="700"
            fontFamily="Plus Jakarta Sans, sans-serif"
          >
            Ae
          </text>
        </svg>
      );
    case 'capcut':
      return (
        <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
          <path
            d="M6.5 9.5L21.5 18.5"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M21.5 9.5L6.5 18.5"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <rect
            x="4.5"
            y="6.5"
            width="13"
            height="15"
            rx="3"
            stroke="currentColor"
            strokeWidth="1.6"
          />
        </svg>
      );
    case 'elevenlabs':
      return (
        <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
          <rect x="9.5" y="5.5" width="3" height="17" rx="1.2" fill="currentColor" />
          <rect x="15.5" y="5.5" width="3" height="17" rx="1.2" fill="currentColor" />
        </svg>
      );
  }
}

export function InstagramIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className} aria-hidden="true">
      <rect x="2.5" y="2.5" width="19" height="19" rx="5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.6" cy="6.4" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function YouTubeIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className} aria-hidden="true">
      <rect x="2.5" y="5" width="19" height="14" rx="4" />
      <path d="M10 9.2L15.2 12L10 14.8V9.2Z" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function LinkedInIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className} aria-hidden="true">
      <rect x="2.5" y="2.5" width="19" height="19" rx="3.5" />
      <path d="M7.8 10.5V16.8" strokeLinecap="round" />
      <circle cx="7.8" cy="7.5" r="1" fill="currentColor" stroke="none" />
      <path d="M11.6 16.8V10.5M11.6 12.8C11.6 11.4 12.7 10.4 14.1 10.4C15.5 10.4 16.4 11.3 16.4 12.9V16.8" strokeLinecap="round" />
    </svg>
  );
}

export function BehanceIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className={className} aria-hidden="true">
      <path d="M3.5 7.5H8.2C9.6 7.5 10.5 8.3 10.5 9.5C10.5 10.5 9.9 11.2 9 11.5C10.1 11.8 10.9 12.7 10.9 14C10.9 15.5 9.8 16.5 8.1 16.5H3.5V7.5Z" strokeLinejoin="round" />
      <path d="M3.5 11.8H8.3" />
      <path d="M14.2 8.2H19.4" strokeLinecap="round" />
      <path d="M20.4 13.5H13.6C13.7 15.3 15 16.6 17 16.6C18.3 16.6 19.3 16 19.9 15.2" strokeLinecap="round" />
      <path d="M13.6 13.5C13.7 11.6 15 10.4 16.9 10.4C18.9 10.4 20.3 11.7 20.4 13.5" strokeLinecap="round" />
    </svg>
  );
}

export function WhatsAppIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className} aria-hidden="true">
      <path
        d="M20.2 11.8C20.2 16.3 16.5 20 12 20C10.5 20 9.1 19.6 7.9 18.9L3.8 20L5 16C4.2 14.8 3.8 13.3 3.8 11.8C3.8 7.3 7.5 3.6 12 3.6C16.5 3.6 20.2 7.3 20.2 11.8Z"
        strokeLinejoin="round"
      />
      <path
        d="M9.4 8.9C9.1 8.9 8.7 9.1 8.5 9.4C8.2 9.8 8.2 10.7 8.8 11.8C9.5 13 10.9 14.4 12.2 15C13.3 15.5 14.2 15.4 14.7 15C15 14.8 15.2 14.4 15.2 14C15.2 13.8 15.1 13.7 14.9 13.6L13.7 13C13.5 12.9 13.3 13 13.1 13.2L12.7 13.6C12.6 13.7 12.4 13.8 12.2 13.7C11.4 13.3 10.6 12.5 10.2 11.7C10.1 11.5 10.1 11.3 10.3 11.1L10.7 10.7C10.8 10.5 10.9 10.3 10.8 10.1L10.2 8.9C10.1 8.8 9.8 8.9 9.4 8.9Z"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
