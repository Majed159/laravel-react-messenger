import {usePage} from "@inertiajs/react";
import ReactMarkdown from "react-markdown";
import  React from "react";
import UserAvatar  from "@/Components/App/UserAvatar.jsx";
import  {formatMessageDateLong} from "@/helpers"

const MessageItem = ({message}) => {
    const currentUser = usePage().props.auth.user;
    const isOwnMessage = String(message.sender_id) === String(currentUser.id);
    return (
        <div className={"chat " + (isOwnMessage
            ? "chat-end"
                : "chat-start"
        )}>
            {<UserAvatar user={message.sender} />}
            <div className= "chat-header" >
                {isOwnMessage
                    ? message.sender.name
                    : ""
                }
                <time className="text-xs opacity-50 ml-2">
                    {formatMessageDateLong(message.created_at)}
                </time>

            </div>

            <div

            className={"chat-bubble relative " + (isOwnMessage
            ? "chat-bubble-info"
            : ""
            )}>
            <div className="chat-message">
                <div className="chat-message-content">
                    <ReactMarkdown>{message.message}</ReactMarkdown>
                </div>
            </div>
            </div>

        </div>
    )
}
export  default  MessageItem;
