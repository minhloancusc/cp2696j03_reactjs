import "./UserPic.css"
function UserPic() {
    const styles = {height: "200px",aspectRatio: "1/1",borderRadius: "50%",objectFit: "cover",};
    return (
        <div>
            <img
                // style={styles}
                className="profile-pic"
                src="https://images.pexels.com/photos/1704488/pexels-photo-1704488.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=500"
                alt="Mark"
            />
        </div>
    );
}

export default UserPic