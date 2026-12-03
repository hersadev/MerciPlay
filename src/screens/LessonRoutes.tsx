import { useMemo, useState } from 'react';
import { LESSON_UNIT, lessonById, lessonIndex, LESSONS, sessionKind } from '../data';
import { buildLesson, buildPractice } from '../engine/lessonBuilder';
import { buildPairs } from '../engine/pairs';
import { exerciseOptions } from '../services/exerciseOptions';
import { goBack, Redirect } from '../state/router';
import { useStore } from '../state/store';
import { Session } from './Session';

/*
 * Las pantallas que generan una sesión de ejercicios: lecciones de la ruta y repaso.
 * Van en un trozo aparte con Session y los generadores, que la portada no necesita: se descarga
 * al abrir la primera lección (y el service worker lo guarda).
 */

export function LessonRoute({ id }: { id: string }) {
  const { progress } = useStore();
  const lesson = lessonById(id);
  const idx = lessonIndex(id);
  const firstPending = LESSONS.findIndex((l) => !progress.completed[l.id]);
  const unlocked = lesson && (progress.completed[id] || idx === firstPending);
  const [attempt, setAttempt] = useState(0);
  // Se genera una vez por intento: si cambiara el progreso a mitad, la lección no se rehace.
  const exercises = useMemo(() => (lesson ? buildLesson(lesson, exerciseOptions(progress.settings)) : []), [id, attempt]);

  if (!lesson || !unlocked) {
    return <Redirect to="/" />;
  }
  return (
    <Session
      key={`${id}-${attempt}`}
      exercises={exercises}
      kind={sessionKind(lesson)}
      lessonId={id}
      color={LESSON_UNIT[id].color}
      title={lesson.title}
      onExit={() => goBack('/')}
      onRestart={() => setAttempt((a) => a + 1)}
    />
  );
}

/** «¿Cuál has oído?» de un grupo de pares mínimos, o de todos («todo»). */
export function EarRoute({ group }: { group: string }) {
  const { audioOn } = useStore();
  const exercises = useMemo(() => buildPairs(group === 'todo' ? null : [group]), [group]);
  // Sin audio al entrar no hay nada que oír: de vuelta a la lista, que explica cómo activarlo.
  // Si se pausa a mitad, la sesión sigue y cambia cada par por su traducción.
  const [hadAudio] = useState(audioOn);
  if (!exercises.length || !hadAudio) return <Redirect to="/oido" />;
  return <Session key={group} exercises={exercises} kind="practice" color="var(--ai)" title="¿Cuál has oído?" onExit={() => goBack('/oido')} />;
}

export function PracticeRoute() {
  const { progress } = useStore();
  // Se genera una vez al entrar: el repaso no cambia aunque cambie el progreso.
  const exercises = useMemo(() => buildPractice(progress.completed, progress.stats, exerciseOptions(progress.settings)), []);
  if (!exercises.length) {
    return <Redirect to="/practica" />;
  }
  return <Session exercises={exercises} kind="practice" onExit={() => goBack('/practica')} />;
}
