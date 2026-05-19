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
  function handleSplitBill(value) {
    setFriends((friends) =>
      friends.map((friend) =>
        friend.id === selectedFriend.id
          ? { ...friend, balance: friend.balance + value }
          : friend,
      ),
    );
    setselectedFriend(null);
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
      {selectedFriend && (
        <Splitbill
          selectedFriend={selectedFriend}
          OnSplitBill={handleSplitBill}
          key={selectedFriend.id}
        />
      )}
    </div>
  );
}

function FriendsList({ friends, handleselectedFriend, selectedFriend }) {
  return (
    <ul>
      {friends.map((friend) => (
        <li
          key={friend.id}
          className={selectedFriend?.id === friend?.id ? "selected" : ""}
        >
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
  const [image, setImage] = useState("https://i.pravatar.cc/48?u");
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
      image: `${image}?=${id}`,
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
        <input
          type="text"
          value={image}
          onChange={(e) => setImage(e.target.value)}
        />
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

function Splitbill({ selectedFriend, OnSplitBill }) {
  const [bill, setBill] = useState("");
  const [payedByUser, setPayedByUser] = useState("");
  const payedByFriend = Number(bill - payedByUser);
  const [whoIsPaying, setWhoIsPaying] = useState("user");

  function handleSubmit(e) {
    e.preventDefault();
    if (!bill || !payedByUser) return;
    OnSplitBill(whoIsPaying === "user" ? payedByFriend : -payedByFriend);
  }

  return (
    <form className="form-split-bill" onSubmit={handleSubmit}>
      <h2>SPLIT BILL WITH {selectedFriend.name} </h2>
      <label>💰 Bill value</label>
      <input
        type="number"
        value={bill}
        onChange={(e) => setBill(Number(e.target.value))}
      />
      <label>🧍🏼‍♂️ Your expense </label>
      <input
        type="number"
        value={payedByUser}
        onChange={(e) =>
          setPayedByUser(
            Number(e.target.value) > bill
              ? payedByUser
              : Number(e.target.value),
          )
        }
      />
      <label>👭 {selectedFriend.name}'s expens: </label>
      <input type="number" readOnly value={payedByFriend} />
      <label>🤑 Who is paying the bill?</label>
      <select
        value={whoIsPaying}
        onChange={(e) => setWhoIsPaying(e.target.value)}
      >
        <option value="user">you</option>
        <option value="friend"> {selectedFriend.name}</option>
      </select>
      <Button>Split bill</Button>
    </form>
  );
}
