'use client';

import { useMemo, useState } from 'react';
import { DndContext, DragEndEvent, DragOverlay, DragStartEvent, PointerSensor, useDraggable, useDroppable, useSensor, useSensors } from '@dnd-kit/core';
import { GripVertical, LayoutDashboard, Plus, Sparkles, Trash2, X } from 'lucide-react';
import { addCard, Card, Column, deleteCard, initialColumns, moveCard, renameColumn } from '@/lib/board';
import styles from './Board.module.css';

function CardView({ card, overlay = false, onDelete }: { card: Card; overlay?: boolean; onDelete?: (id: string) => void }) {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({ id: card.id });
  const style = transform && !overlay ? { transform: `translate3d(${transform.x}px, ${transform.y}px, 0)` } : undefined;
  return (
    <article ref={setNodeRef} style={style} className={`${styles.card} ${isDragging ? styles.dragging : ''} ${overlay ? styles.overlayCard : ''}`} {...listeners} {...attributes}>
      <div className={styles.cardTopline}><span className={styles.cardLabel}>Task</span><GripVertical size={15} aria-hidden="true" /></div>
      <h3>{card.title}</h3>
      <p>{card.details}</p>
      {!overlay && onDelete && <button className={styles.deleteButton} type="button" aria-label={`Delete ${card.title}`} onPointerDown={(event) => event.stopPropagation()} onClick={(event) => { event.stopPropagation(); onDelete(card.id); }}><Trash2 size={15} /></button>}
    </article>
  );
}

function ColumnView({ column, onRename, onAdd, onDelete }: { column: Column; onRename: (id: string, title: string) => void; onAdd: (id: string) => void; onDelete: (id: string) => void }) {
  const { setNodeRef, isOver } = useDroppable({ id: column.id });
  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState(column.title);
  const saveTitle = () => { onRename(column.id, title); setEditing(false); };
  return (
    <section ref={setNodeRef} className={`${styles.column} ${isOver ? styles.columnOver : ''}`} aria-label={`${column.title} column`}>
      <div className={styles.columnHeader}>
        <div className={styles.columnTitleWrap}>
          <span className={styles.columnDot} />
          {editing ? <input autoFocus value={title} aria-label="Column name" onChange={(event) => setTitle(event.target.value)} onBlur={saveTitle} onKeyDown={(event) => { if (event.key === 'Enter') saveTitle(); if (event.key === 'Escape') setEditing(false); }} /> : <button className={styles.columnTitle} type="button" onClick={() => setEditing(true)}>{column.title}</button>}
          <span className={styles.count}>{column.cards.length}</span>
        </div>
        <button className={styles.moreButton} type="button" aria-label={`Rename ${column.title}`} onClick={() => setEditing(true)}>•••</button>
      </div>
      <div className={styles.cards}>{column.cards.map((card) => <CardView key={card.id} card={card} onDelete={onDelete} />)}</div>
      <button className={styles.addButton} type="button" onClick={() => onAdd(column.id)}><Plus size={16} /> Add task</button>
    </section>
  );
}

export default function Board() {
  const [columns, setColumns] = useState(initialColumns);
  const [activeCard, setActiveCard] = useState<Card | null>(null);
  const [modalColumnId, setModalColumnId] = useState<string | null>(null);
  const [newTitle, setNewTitle] = useState('');
  const [newDetails, setNewDetails] = useState('');
  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 8 } }));
  const totalCards = useMemo(() => columns.reduce((sum, column) => sum + column.cards.length, 0), [columns]);

  const handleDragStart = ({ active }: DragStartEvent) => setActiveCard(columns.flatMap((column) => column.cards).find((card) => card.id === active.id) ?? null);
  const handleDragEnd = ({ active, over }: DragEndEvent) => { if (over) setColumns((current) => moveCard(current, String(active.id), String(over.id))); setActiveCard(null); };
  const handleAdd = () => { if (!modalColumnId || !newTitle.trim()) return; setColumns((current) => addCard(current, modalColumnId, { id: `card-${Date.now()}`, title: newTitle.trim(), details: newDetails.trim() || 'No details added yet.' })); setModalColumnId(null); setNewTitle(''); setNewDetails(''); };

  return (
    <main className={styles.shell}>
      <header className={styles.topbar}><div className={styles.brand}><div className={styles.logo}><LayoutDashboard size={20} /></div><span>flowboard</span></div><div className={styles.topbarMeta}><span className={styles.liveDot} /> <span>Personal workspace</span><div className={styles.avatar}>JS</div></div></header>
      <div className={styles.content}>
        <div className={styles.hero}><div><div className={styles.eyebrow}><Sparkles size={14} /> Project workspace</div><h1>Product launch plan</h1><p>Keep the team aligned, one clear move at a time.</p></div><div className={styles.heroActions}><span className={styles.cardTotal}>{totalCards} tasks</span><button className={styles.primaryButton} type="button" onClick={() => setModalColumnId(columns[0].id)}><Plus size={17} /> New task</button></div></div>
        <DndContext sensors={sensors} onDragStart={handleDragStart} onDragEnd={handleDragEnd}><div className={styles.board}>{columns.map((column) => <ColumnView key={column.id} column={column} onRename={(id, title) => setColumns((current) => renameColumn(current, id, title))} onAdd={setModalColumnId} onDelete={(id) => setColumns((current) => deleteCard(current, id))} />)}</div><DragOverlay>{activeCard ? <CardView card={activeCard} overlay /> : null}</DragOverlay></DndContext>
      </div>
      {modalColumnId && <div className={styles.modalBackdrop} role="presentation" onMouseDown={() => setModalColumnId(null)}><div className={styles.modal} role="dialog" aria-modal="true" aria-labelledby="new-task-title" onMouseDown={(event) => event.stopPropagation()}><div className={styles.modalHeader}><div><span className={styles.eyebrow}>Create task</span><h2 id="new-task-title">Add a new task</h2></div><button className={styles.closeButton} type="button" aria-label="Close" onClick={() => setModalColumnId(null)}><X size={18} /></button></div><label>Title<input autoFocus value={newTitle} onChange={(event) => setNewTitle(event.target.value)} placeholder="e.g. Prepare launch checklist" /></label><label>Details<textarea value={newDetails} onChange={(event) => setNewDetails(event.target.value)} placeholder="What does success look like?" rows={4} /></label><div className={styles.modalActions}><button className={styles.secondaryButton} type="button" onClick={() => setModalColumnId(null)}>Cancel</button><button className={styles.primaryButton} type="button" onClick={handleAdd}>Add task</button></div></div></div>}
    </main>
  );
}
