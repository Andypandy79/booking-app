'use client';
import { toast } from 'sonner';
import cancelBooking from '@/actions/cancelBooking';

const CancelBookingButton = ({ bookingId }) => {
  // const handleCancelClick = async () => {
  //   if (!confirm('Are you sure you want to cancel this booking?')) {
  //     return;
  //   }

  //   try {
  //     const result = await cancelBooking(bookingId);

  //     if (result.success) {
  //       toast.success('Booking cancelled successfully!');
  //     }
  //   } catch (error) {
  //     console.log('Failed to cancel booking', error);
  //     return {
  //       error: 'Failed to cancel booking',
  //     };
  //   }
  // };

  return (
    <>
    {/* <button
      onClick={handleCancelClick}
      className='bg-red-500 text-white px-4 py-2 rounded w-full sm:w-auto text-center hover:bg-red-700'
    >
      Cancel Booking
    </button> */}
    <button className='bg-red-500 text-white px-4 py-2 rounded mb-2 sm:mb-0 w-full sm:w-auto text-center hover:bg-red-700'
    
    onClick={() =>
      toast('Are you sure you want to delete booking?', {
        action: {
          label: "Delete",
          onClick: async () => {

      try {
      const result = await cancelBooking(bookingId);

      if (result.success) {
        toast.success('Booking cancelled successfully!');
      }
    } catch (error) {
      console.log('Failed to cancel booking', error);
      return {
        error: 'Failed to cancel booking',
      };
    }
  
    
  }
        },
        cancel: {
          label: "Cancel",
          onClick: () => toast.error('Failed to delete booking'),
        },
      })
    }
  >
    Cancel Booking
  </button></>
  );
};

export default CancelBookingButton;