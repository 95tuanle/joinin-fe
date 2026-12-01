'use client';

import { deleteEvent, joinEvent, quitEvent } from '@/app/lib/event-action';
import Link from 'next/link';

enum ActionType {
  DELETE = 'DELETE',
  JOIN = 'JOIN',
  QUIT = 'QUIT',
  // UPDATE = 'UPDATE',
  EDIT = 'EDIT',
}

interface IProps {
  eventId: String;
  actionType: String;
}

export default function ActionButton({ eventId, actionType }: IProps) {
  switch (actionType) {
    case ActionType.DELETE:
      return (
        <button
          className="bg-red-600 items-center px-3 py-2 text-sm font-medium text-center text-white rounded-lg focus:ring-4 focus:outline-hidden focus:ring-blue-300 hover:bg-red-700 focus:ring-red-800"
          onClick={() => deleteEvent(eventId)}
        >
          Delete
        </button>
      );
    case ActionType.EDIT:
      return (
        <Link
          href={`/home/event/manage/${eventId}`}
          className="bg-slate-600 items-center px-3 py-2 text-sm font-medium text-center text-white rounded-lg focus:ring-4 focus:outline-hidden focus:ring-blue-300 hover:bg-slate-700 focus:ring-slate-800"
        >
          <button>Edit</button>
        </Link>
      );
    case ActionType.JOIN:
      return (
        <button
          className="items-center px-3 py-2 text-sm font-medium text-center text-white rounded-lg focus:ring-4 focus:outline-hidden bg-blue-600 hover:bg-blue-700 focus:ring-blue-800"
          onClick={() => joinEvent(eventId)}
        >
          I&apos;m In!
        </button>
      );
    case ActionType.QUIT:
      return (
        <button
          className="items-center px-3 py-2 text-sm font-medium text-center text-white rounded-lg focus:ring-4 focus:outline-hidden bg-red-600 hover:bg-red-700 focus:ring-red-800"
          onClick={() => quitEvent(eventId)}
        >
          Quit
        </button>
      );
    default:
      throw Error('not select the action type');
  }
}
