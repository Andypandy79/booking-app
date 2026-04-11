'use client';
import {toast} from 'sonner';
import { FaTrash } from 'react-icons/fa';
import deleteRoom from '@/actions/deleteRoom';

const DeleteRoomButton = ({ roomId }) => {
  // const handleDelete = async () => {
    
  //   const confirmed = window.confirm(
  //     'Are you sure you want to delete apartment?'
  //   );

  //   if (confirmed) {
  //     try {
  //       const response = await deleteRoom(roomId);
  //       toast.success('Apartment deleted successfully!');
  //     } catch (error) {
  //       console.log('Failed to delete apartment', error);
  //       toast.error('Failed to delete apartment');
  //     }
  //   }
  // };

  return (<>
    {/* <button
      onClick={handleDelete}
      className='bg-red-500 text-white px-4 py-2 rounded mb-2 sm:mb-0 w-full sm:w-auto text-center hover:bg-red-700'
    >
      <FaTrash className='inline mr-1' /> Delete
    </button> */}
    <button className='bg-red-500 text-white px-4 py-2 rounded mb-2 sm:mb-0 w-full sm:w-auto text-center hover:bg-red-700'
    
    onClick={() =>
      toast('Are you sure you want to delete apartment?', {
        action: {
          label: "Delete",
          onClick: async () => {

      try {
        const response = await deleteRoom(roomId);
        toast.success('Apartment deleted successfully!');
      } catch (error) {
        console.log('Failed to delete apartment', error);
      }
    
  }
        },
        cancel: {
          label: "Cancel",
          onClick: () => toast.error('Failed to delete apartment'),
        },
      })
    }
  >
    <FaTrash className='inline mr-1' /> Delete
  </button>
    </>
    
  );
};

export default DeleteRoomButton;