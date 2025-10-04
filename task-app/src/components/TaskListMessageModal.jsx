import React from 'react';
import MessageModal from '../common/MessageModal';

const TaskListMessageModal = ({ isOpen, type, message, onClose }) => {
  return (
    <MessageModal isOpen={isOpen} type={type} message={message} onClose={onClose} />
  );
};

export default TaskListMessageModal;
