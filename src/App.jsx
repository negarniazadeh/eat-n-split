import { useState } from "react";

const initialFriends = [
  {
    id: 118836,
    name: "Clark",
    image: "https://i.pravatar.cc/48?u=118836",
    balance: -7,
  },
  {
    id: 933372,
    name: "Sarah",
    image: "https://i.pravatar.cc/48?u=933372",
    balance: 20,
  },
  {
    id: 499476,
    name: "Anthony",
    image: "https://i.pravatar.cc/48?u=499476",
    balance: 0,
  },
];

export default function App() {
  const [friends, setFriends] = useState(initialFriends);
  const [ShowAddFriend, setShowAddFriend] = useState(false);
  const [selectedFriend, setselectedFriend] = useState(null);

  function handleShowAddFriend() {
    setShowAddFriend((prev) => !prev);
  }

  function handleselectedFriend(friend) {
    setselectedFriend((current) => {
      return current?.id === friend?.id ? null : friend;
    });
  }

  return (
    <div className="app">
      <div className="sidebar">
        <FriendsList
          friends={friends}
          handleselectedFriend={handleselectedFriend}
          selectedFriend={selectedFriend}
        />

        {ShowAddFriend && <AddFriend setFriends={setFriends} />}

        <Button onClick={handleShowAddFriend}>
          {ShowAddFriend ? "CLOSE" : "ADD FRIEND"}
        </Button>
      </div>
    </div>
  );
}

function FriendsList({ friends, handleselectedFriend, selectedFriend }) {
  return (
    <ul>
      {friends.map((friend) => (
        <li key={friend.id}>
          <img src={friend.image} alt={friend.name}></img>
          <h3>{friend.name}</h3>
          {friend.balance < 0 && (
            <p className="red">
              you owe {friend.name} {Math.abs(friend.balance)}$
            </p>
          )}
          {friend.balance == 0 && <p>you and {friend.name} are even</p>}
          {friend.balance > 0 && (
            <p className="green">
              {friend.name} owes you {friend.balance}$
            </p>
          )}
          <Button onClick={() => handleselectedFriend(friend)}>
            {selectedFriend?.id === friend?.id ? "close" : "select"}
          </Button>
        </li>
      ))}
    </ul>
  );
}

function AddFriend({ setFriends }) {
  const [name, setName] = useState("");
  const [error, seterror] = useState("");
  function handleaddfrien(e) {
    e.preventDefault();

    if (!name.trim()) {
      seterror("friend name cant be empty!!");
      return;
    }

    let id = crypto.randomUUID();
    const newFriends = {
      id: id,
      name: name,
      image: `https://i.pravatar.cc/48?u=${id}`,
      balance: 0,
    };

    setFriends((prev) => [...prev, newFriends]);
    seterror("");
    setName("");
  }

  return (
    <>
      <form className="form-add-friend">
        <label>👩🏼‍🤝‍👩🏻Friend name</label>
        <input
          type="text"
          value={name}
          onChange={(e) => {
            setName(e.target.value);

            if (e.target.value) {
              seterror("");
            }
          }}
        />
        {error && <p style={{ color: "red", fontSize: "12px" }}>{error}</p>}
        <label>🌆 Image URL</label>
        <input type="text" defaultValue="https://i.pravatar.cc/48" />
        <Button onClick={handleaddfrien}>ADD</Button>
      </form>
    </>
  );
}
function Button({ onClick, children }) {
  return (
    <button className="button" onClick={onClick}>
      {children}
    </button>
  );
}

function Splitbill() {
  return (
    <form className="form-split-bill">
      <h2>SPLIT BILL WITH </h2>
      <label>💰 Bill value</label>
      <input type="text" />
      <label>🧍🏼‍♂️ Your expense </label>
      <input type="text" />
      <label>👭 Sarah's expens: </label>
      <input type="text" />
      <label>🤑 Who is paying the bill?</label>
      <select>
        <option>you</option>
        <option>you</option>
      </select>
      <Button>Split bill</Button>
    </form>
  );
}
