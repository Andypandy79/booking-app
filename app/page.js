import RoomCard from '@/components/RoomCard';
import Heading from '@/components/Heading';
import getAllRooms from '@/actions/getAllRooms';

export default async function Home() {
  const rooms = await getAllRooms();

  return (
    <>
      <Heading title='Available Apartments' />
      {rooms.length > 0 ? (
        rooms.map((room) => <RoomCard room={room} key={room.$id} />)
      ) : (
        <p>No apartments available at the moment</p>
      )}
    </>
  );
}