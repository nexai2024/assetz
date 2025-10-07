import { apiRequest } from '../config/api.js';

interface Note {
  id: string;
  assetId: string;
  title: string;
  content: string;
  createdAt: string;
  updatedAt: string;
  authorId: string;
}

interface CreateNoteData {
  assetId: string;
  title: string;
  content: string;
}

interface UpdateNoteData {
  title?: string;
  content?: string;
}

interface ApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;
}

class NoteService {
  async getAssetNotes(assetId: string): Promise<Note[]> {
    try {
      const data: ApiResponse<Note[]> = await apiRequest(`/assets/${assetId}/notes`);
      return data.data || [];
    } catch (error) {
      console.error('Get asset notes error:', error);
      throw error;
    }
  }

  async createNote(noteData: CreateNoteData): Promise<Note> {
    try {
      const data: ApiResponse<Note> = await apiRequest('/notes', {
        method: 'POST',
        body: JSON.stringify(noteData),
      });
      return data.data;
    } catch (error) {
      console.error('Create note error:', error);
      throw error;
    }
  }

  async updateNote(noteId: string, updates: UpdateNoteData): Promise<Note> {
    try {
      const data: ApiResponse<Note> = await apiRequest(`/notes/${noteId}`, {
        method: 'PUT',
        body: JSON.stringify(updates),
      });
      return data.data;
    } catch (error) {
      console.error('Update note error:', error);
      throw error;
    }
  }

  async deleteNote(noteId: string): Promise<boolean> {
    try {
      await apiRequest(`/notes/${noteId}`, {
        method: 'DELETE',
      });
      return true;
    } catch (error) {
      console.error('Delete note error:', error);
      throw error;
    }
  }
}

export const noteService = new NoteService();


