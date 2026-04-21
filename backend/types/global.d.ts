

type RequestProps = {
  id: string;

  fromId: string;
  from: UserProps;

  toId: string;
  to: UserProps;

  message: string;
  status: "pending" | "accepted" | "rejected";

  createdAt: Date;
  updatedAt: Date;
};


type MessageProps = {
  id: string;

  senderId: string;
  sender: UserProps;

  receiverId: string;
  receiver: UserProps;

  message: string;
  timeStamp: Date;

  createdAt: Date;
  updatedAt: Date;
};


type UserProps = {
  id: string;
  name: string;
  email: string;
  password: string;
  image?: string | null;

  friendIds: string[];

  sentRequests: RequestProps[];
  receivedRequests: RequestProps[];

  sentMessages: MessageProps[];
  receivedMessages: MessageProps[];

  createdAt: Date;
  updatedAt: Date;
};
