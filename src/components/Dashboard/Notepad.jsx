import React, { useState } from 'react';
import { useFinance } from '../../context/FinanceContext';
import { Card, CardHeader, CardContent } from '../ui/Card';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Trash2, StickyNote } from 'lucide-react';

export default function Notepad() {
  const { notes, addNote, deleteNote, role } = useFinance();
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  const handleAdd = (e) => {
    e.preventDefault();
    if(title && content) {
      addNote({ title, content, date: new Date().toISOString() });
      setTitle(''); setContent('');
    }
  }

  return (
    <Card className="h-full">
      <CardHeader>
        <h3 className="font-semibold text-textMain flex items-center gap-2"><StickyNote className="w-5 h-5 text-teal-500"/> Personal Notepad</h3>
      </CardHeader>
      <CardContent>
        {role === 'admin' && (
          <form onSubmit={handleAdd} className="space-y-3 mb-6">
            <Input placeholder="Note Title" value={title} onChange={e => setTitle(e.target.value)} required />
            <textarea 
              className="w-full px-3 py-2 border border-border rounded-md bg-surface text-textMain outline-none focus:border-teal-500 resize-none" 
              placeholder="Write your financial reminders here..." 
              rows="3" 
              value={content} 
              onChange={e => setContent(e.target.value)} 
              required 
            />
            <Button type="submit" variant="secondary" className="w-full py-2 text-sm shadow-none border-dashed border-teal-300">Save Note</Button>
          </form>
        )}
        <div className="space-y-3 max-h-[300px] overflow-y-auto pr-2">
          {notes.length === 0 ? <p className="text-sm text-textMuted text-center py-4">No notes saved. Add reminders or goals.</p> : null}
          {notes.map(note => (
            <div key={note.id} className="p-3 bg-teal-50/50 dark:bg-teal-900/10 rounded-lg border border-teal-100 dark:border-teal-800/50 group relative">
              <h4 className="text-sm font-bold text-textMain pr-6">{note.title}</h4>
              <p className="text-xs text-textMuted mt-1">{note.content}</p>
              {role === 'admin' && (
                <button 
                  onClick={() => deleteNote(note.id)} 
                  className="absolute top-2 right-2 p-1.5 text-slate-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity rounded"
                >
                  <Trash2 className="w-4 h-4"/>
                </button>
              )}
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
