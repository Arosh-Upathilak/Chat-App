type LoginProps = {
  email: string;
  password: string;
};

type RegisterProps = {
  name: string;
  email: string;
  password: string;
};

type DecodeTokenProps = {
  id: string;
};
type UserProps = {
  id: string;
  name: string;
  email: string;
  image: string;
};

type UserCartsProps = {
  item: UserProps;
};

type RootStackParamList = {
  Request: {
    name: string;
    receiverId: string;
  };
};

type RequestType = {
  id: string;
  message: string;
  fromId: string;
  toId: string;
  from: {
    id: string;
    name: string;
    email: string;
    image: string;
  };
  status: string;
  updatedAt: Date;
  createdAt: Date;
};

type ChatProps = {
  item: UserProps;
};

type RootStackParamChatRoomList = {
  Request: {
    name: string;
    receiverId: string;
    image: string;
  };
};

type MessagesProps = {
  id: string;
  senderId: string;
  receiverId: string;
  message: string;
  timeStamp: Date;
  updatedAt: Date;
  createdAt: Date;
};
