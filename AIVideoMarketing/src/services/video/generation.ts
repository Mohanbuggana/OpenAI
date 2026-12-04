import { isApiConfigured } from '../../core/config';
import { postJson } from '../api/client';

export type VideoRequest = {
  agent: string;
  prompt: string;
  style: string;
  ratio: string;
  duration: string;
  quality: string;
};

export type GenerationResult = { videoUrl: string; jobId: string };

export async function requestVideo(request: VideoRequest): Promise<GenerationResult> {
  if (!isApiConfigured) {
    throw new Error('Video generation is in DEMO MODE. Configure a secure backend before generating real videos.');
  }
  return postJson<GenerationResult>('/videos/generations', request);
}
