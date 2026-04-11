import Heading from "@/components/Heading";
import MyRoomCard from "@/components/MyRoomCard";
import getMyRooms from "@/actions/getMyRooms";

const MyRoomPage = async () => {
    const rooms = await getMyRooms()
    return ( 
        <>
        <Heading title='My Apartments' />
        {rooms.length > 0 ? (
        rooms.map((room) => <MyRoomCard key={room.$id} room={room} />)
      ) : (
        <p>You have no apartments</p>
      )}
        </>
     );
}
 
export default MyRoomPage;