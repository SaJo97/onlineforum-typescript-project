type ThreadCategory = "THREAD" | "QNA";

type User = {
  id?: number;
  userName: string;
  password: string;
  isModerator: boolean;
};
type Thread = {
  id: number;
  title: string;
  category: ThreadCategory;
  creationDate: string;
  description: string;
  creator: User;
  locked?: boolean;
  tags: ThreadTag[];
};
type QNAThread = Thread & {
  category: "QNA";
  isAnswered: boolean;
  commentAnswerId?: number;
};

type Comments = {
  id: number;
  thread: number;
  content: string;
  creator: User;
  isAnswer: boolean;
};

type ThreadTag = {
  id: number;
  name: string;
};
