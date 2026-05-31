export interface MessageDto {
  id: number;
  senderId: number;
  senderName: string;
  receiverId: number;
  content: string;
  imageUrl?: string;
  createdAt: string;
}
