import React from 'react';
import { XMarkIcon } from './Icons';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
  title: string;
}

const Modal: React.FC<ModalProps> = ({ isOpen, onClose, children, title }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 z-50 flex justify-center items-center p-4">
      <div 
        className="bg-white rounded-xl shadow-2xl w-full max-w-2xl transform transition-all duration-300 ease-out"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-center p-5 border-b border-slate-200">
          <h3 className="text-2xl font-bold text-slate-800">{title}</h3>
          <button
            onClick={onClose}
            className="text-slate-500 hover:text-slate-800 p-1 rounded-full transition-colors"
          >
            <XMarkIcon className="h-7 w-7" />
          </button>
        </div>
        <div className="p-6">
          {children}
        </div>
        <div className="p-4 bg-slate-50 rounded-b-xl flex justify-end">
            <button onClick={onClose} className="bg-slate-200 text-slate-800 hover:bg-slate-300 font-bold py-2 px-6 rounded-lg transition-colors duration-300">
                Close
             </button>
        </div>
      </div>
    </div>
  );
};

export default Modal;
