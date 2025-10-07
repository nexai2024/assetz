import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as FiIcons from 'react-icons/fi';
import SafeIcon from '../../common/SafeIcon';
import { noteService } from '../../services/noteService';

const { FiFileText, FiPlus, FiEdit, FiTrash2, FiSave, FiX } = FiIcons;

const NotesManager = ({ assetId }) => {
  const [notes, setNotes] = useState([]);
  const [showAddNote, setShowAddNote] = useState(false);
  const [editingNote, setEditingNote] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (assetId) {
      loadNotes();
    }
  }, [assetId]);

  const loadNotes = async () => {
    try {
      const data = await noteService.getAssetNotes(assetId);
      setNotes(data);
    } catch (error) {
      console.error('Error loading notes:', error);
    }
  };

  const handleAddNote = async (noteData) => {
    setLoading(true);
    try {
      await noteService.createNote({ ...noteData, assetId });
      await loadNotes();
      setShowAddNote(false);
    } catch (error) {
      console.error('Error adding note:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateNote = async (noteId, updates) => {
    setLoading(true);
    try {
      await noteService.updateNote(noteId, updates);
      await loadNotes();
      setEditingNote(null);
    } catch (error) {
      console.error('Error updating note:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteNote = async (noteId) => {
    if (!confirm('Are you sure you want to delete this note?')) return;
    
    try {
      await noteService.deleteNote(noteId);
      await loadNotes();
    } catch (error) {
      console.error('Error deleting note:', error);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getPriorityColor = (priority) => {
    const colors = {
      low: 'bg-green-100 text-green-800',
      medium: 'bg-yellow-100 text-yellow-800',
      high: 'bg-red-100 text-red-800'
    };
    return colors[priority] || 'bg-secondary-100 text-secondary-800';
  };

  const getCategoryColor = (category) => {
    const colors = {
      general: 'bg-blue-100 text-blue-800',
      maintenance: 'bg-purple-100 text-purple-800',
      security: 'bg-red-100 text-red-800',
      performance: 'bg-green-100 text-green-800',
      issue: 'bg-orange-100 text-orange-800'
    };
    return colors[category] || 'bg-secondary-100 text-secondary-800';
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h4 className="text-sm font-medium text-secondary-900 flex items-center">
          <SafeIcon icon={FiFileText} className="w-4 h-4 mr-2" />
          Notes ({notes.length})
        </h4>
        <button
          onClick={() => setShowAddNote(true)}
          className="text-xs bg-primary-600 text-white px-3 py-1 rounded hover:bg-primary-700 transition-colors flex items-center space-x-1"
        >
          <SafeIcon icon={FiPlus} className="w-3 h-3" />
          <span>Add Note</span>
        </button>
      </div>

      <div className="space-y-3 max-h-64 overflow-y-auto">
        <AnimatePresence>
          {notes.map((note) => (
            <motion.div
              key={note.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="p-3 bg-secondary-50 border border-secondary-200 rounded-lg"
            >
              {editingNote === note.id ? (
                <NoteEditor
                  note={note}
                  onSave={(updates) => handleUpdateNote(note.id, updates)}
                  onCancel={() => setEditingNote(null)}
                  loading={loading}
                />
              ) : (
                <div className="space-y-2">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-1">
                        <h5 className="font-medium text-secondary-900 text-sm">
                          {note.title}
                        </h5>
                        <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${getCategoryColor(note.category)}`}>
                          {note.category}
                        </span>
                        <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${getPriorityColor(note.priority)}`}>
                          {note.priority}
                        </span>
                      </div>
                      <p className="text-secondary-700 text-sm whitespace-pre-wrap">
                        {note.content}
                      </p>
                      <div className="flex items-center justify-between mt-2 text-xs text-secondary-500">
                        <span>Created: {formatDate(note.createdAt)}</span>
                        {note.updatedAt !== note.createdAt && (
                          <span>Updated: {formatDate(note.updatedAt)}</span>
                        )}
                      </div>
                    </div>
                    <div className="flex space-x-1 ml-3">
                      <button
                        onClick={() => setEditingNote(note.id)}
                        className="p-1 text-secondary-400 hover:text-secondary-600 rounded"
                      >
                        <SafeIcon icon={FiEdit} className="w-3 h-3" />
                      </button>
                      <button
                        onClick={() => handleDeleteNote(note.id)}
                        className="p-1 text-secondary-400 hover:text-red-600 rounded"
                      >
                        <SafeIcon icon={FiTrash2} className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          ))}
        </AnimatePresence>
        
        {notes.length === 0 && (
          <div className="text-center py-6 text-secondary-500 text-sm border border-dashed border-secondary-300 rounded-lg">
            <SafeIcon icon={FiFileText} className="w-8 h-8 mx-auto mb-2 text-secondary-400" />
            <p>No notes yet</p>
            <p className="text-xs mt-1">Add notes to keep track of important information</p>
          </div>
        )}
      </div>

      {/* Add Note Modal */}
      {showAddNote && (
        <AddNoteModal
          onAdd={handleAddNote}
          onCancel={() => setShowAddNote(false)}
          loading={loading}
        />
      )}
    </div>
  );
};

const NoteEditor = ({ note, onSave, onCancel, loading }) => {
  const [formData, setFormData] = useState({
    title: note.title,
    content: note.content,
    category: note.category,
    priority: note.priority
  });

  const categories = [
    { value: 'general', label: 'General' },
    { value: 'maintenance', label: 'Maintenance' },
    { value: 'security', label: 'Security' },
    { value: 'performance', label: 'Performance' },
    { value: 'issue', label: 'Issue' }
  ];

  const priorities = [
    { value: 'low', label: 'Low' },
    { value: 'medium', label: 'Medium' },
    { value: 'high', label: 'High' }
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <div className="grid grid-cols-2 gap-3">
        <input
          type="text"
          value={formData.title}
          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
          className="px-2 py-1 border border-secondary-300 rounded text-sm focus:ring-1 focus:ring-primary-500"
          placeholder="Note title"
          required
        />
        <div className="grid grid-cols-2 gap-2">
          <select
            value={formData.category}
            onChange={(e) => setFormData({ ...formData, category: e.target.value })}
            className="px-2 py-1 border border-secondary-300 rounded text-sm focus:ring-1 focus:ring-primary-500"
          >
            {categories.map(cat => (
              <option key={cat.value} value={cat.value}>{cat.label}</option>
            ))}
          </select>
          <select
            value={formData.priority}
            onChange={(e) => setFormData({ ...formData, priority: e.target.value })}
            className="px-2 py-1 border border-secondary-300 rounded text-sm focus:ring-1 focus:ring-primary-500"
          >
            {priorities.map(pri => (
              <option key={pri.value} value={pri.value}>{pri.label}</option>
            ))}
          </select>
        </div>
      </div>
      
      <textarea
        value={formData.content}
        onChange={(e) => setFormData({ ...formData, content: e.target.value })}
        className="w-full px-2 py-1 border border-secondary-300 rounded text-sm focus:ring-1 focus:ring-primary-500"
        rows="3"
        placeholder="Note content"
        required
      />
      
      <div className="flex space-x-2">
        <button
          type="submit"
          disabled={loading}
          className="px-3 py-1 bg-primary-600 text-white rounded text-xs hover:bg-primary-700 disabled:opacity-50"
        >
          <SafeIcon icon={FiSave} className="w-3 h-3" />
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="px-3 py-1 bg-secondary-300 text-secondary-700 rounded text-xs hover:bg-secondary-400"
        >
          <SafeIcon icon={FiX} className="w-3 h-3" />
        </button>
      </div>
    </form>
  );
};

const AddNoteModal = ({ onAdd, onCancel, loading }) => {
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    category: 'general',
    priority: 'medium'
  });

  const categories = [
    { value: 'general', label: 'General' },
    { value: 'maintenance', label: 'Maintenance' },
    { value: 'security', label: 'Security' },
    { value: 'performance', label: 'Performance' },
    { value: 'issue', label: 'Issue' }
  ];

  const priorities = [
    { value: 'low', label: 'Low' },
    { value: 'medium', label: 'Medium' },
    { value: 'high', label: 'High' }
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    onAdd(formData);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white rounded-lg p-6 w-full max-w-md mx-4"
      >
        <h3 className="text-lg font-semibold mb-4">Add New Note</h3>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-secondary-700 mb-1">
              Title
            </label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="w-full px-3 py-2 border border-secondary-300 rounded focus:ring-2 focus:ring-primary-500"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium text-secondary-700 mb-1">
                Category
              </label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className="w-full px-3 py-2 border border-secondary-300 rounded focus:ring-2 focus:ring-primary-500"
              >
                {categories.map(cat => (
                  <option key={cat.value} value={cat.value}>{cat.label}</option>
                ))}
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-secondary-700 mb-1">
                Priority
              </label>
              <select
                value={formData.priority}
                onChange={(e) => setFormData({ ...formData, priority: e.target.value })}
                className="w-full px-3 py-2 border border-secondary-300 rounded focus:ring-2 focus:ring-primary-500"
              >
                {priorities.map(pri => (
                  <option key={pri.value} value={pri.value}>{pri.label}</option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-secondary-700 mb-1">
              Content
            </label>
            <textarea
              value={formData.content}
              onChange={(e) => setFormData({ ...formData, content: e.target.value })}
              className="w-full px-3 py-2 border border-secondary-300 rounded focus:ring-2 focus:ring-primary-500"
              rows="4"
              required
            />
          </div>

          <div className="flex space-x-3 pt-4">
            <button
              type="button"
              onClick={onCancel}
              className="flex-1 px-4 py-2 text-secondary-700 bg-secondary-100 rounded hover:bg-secondary-200"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex-1 px-4 py-2 bg-primary-600 text-white rounded hover:bg-primary-700 disabled:opacity-50"
            >
              {loading ? 'Adding...' : 'Add Note'}
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
};

export default NotesManager;