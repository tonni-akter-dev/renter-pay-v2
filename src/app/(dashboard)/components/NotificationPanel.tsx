import React from 'react';
import check from '/public/assets/icons/check.png'
import chat from '/public/assets/icons/chat.png'
import love from '/public/assets/icons/heart.png'
import share from '/public/assets/icons/share.png'
import bookmark from '/public/assets/icons/bookmark.png'
import Image from 'next/image';


interface NotificationPanelProps {
    onClose: () => void;
}

const NotificationPanel: React.FC<NotificationPanelProps> = ({ onClose }) => {
    const notifications = [
        {
            id: 1,
            user: 'Emily',
            action: 'commented on your post',
            content: '"This skincare routine is a game-changer T..."',
            time: '10m ago',
            icon: chat,
        },
        {
            id: 2,
            user: 'Michael and 25 others',
            action: 'liked your review on the new EverGlow Revitalizing Eye Serum...',
            time: '1h ago',
            icon: love,
        },
        {
            id: 3,
            user: 'Sophia',
            action: 'just shared your review on the new hydrating face mask!',
            time: '2h ago',
            icon: share,
        },
        {
            id: 4,
            user: 'Liam',
            action: 'saved your post for later',
            content: '"Can’t wait to try this skincare routine"',
            time: '4h ago',
            icon: bookmark,
        },
        {
            id: 5,
            user: 'Leslie',
            action: 'love on your post',
            content: '"I used this product and I would say it a must h..."',
            time: '9h ago',
            icon: love,
        },
        {
            id: 6,
            user: 'Sophia',
            action: 'replied to your review',
            content: '"I’ve been using this serum too! My skin feels amaz..."',
            time: '9h ago',
            icon: chat
        },
    ];

    return (
        <div className="absolute top-[13%] right-[1%] w-80 bg-white rounded-lg shadow-lg border border-gray-200 py-5 px-4 z-10">
            <div className='relative'>
                <div className=" flex justify-between items-center mb-4">
                    <h3 className="text-lg  font-semibold text-[#141522]">Notification</h3>
                    <button
                        className="text-[#6B7280] hover:text-gray-700 text-[8px] font-medium flex  gap-[5px] items-center rounded-lg p-1.5  border border-[#E9E9E9]">
                        <Image src={check} alt="" />  Mark as read
                    </button>

                </div>
                <button
                    onClick={onClose}
                    className="absolute right-[-2%] top-[-6%] text-gray-500 hover:text-gray-700 focus:outline-none">
                    ✕
                </button>
                <div className="flex flex-col gap-3 max-h-[306px] overflow-y-auto">
                    <div className="text-black text-sm mb-3">Today</div>
                    {notifications
                        .filter((n) => ['10m ago', '1h ago', '2h ago'].includes(n.time))
                        .map((notification) => (
                            <div
                                key={notification.id}
                                className={`flex items-start gap-2 p-2 ${notification.id==1 ? "bg-primary-50":""}  rounded-lg`}
                            >
                                <div className="bg-primary-100 size-[36px] rounded-full flex justify-center items-center">
                                    <Image src={notification?.icon} alt="" />
                                </div>
                                <div className='max-w-[209px] w-full'>
                                    <p className="text-[11px] text-black  line-clamp-2">
                                        <span className="font-medium">{notification.user}</span>
                                        {notification.action}{' '}
                                        {notification.content && (
                                            <span className="text-gray-600">{notification.content}</span>
                                        )}
                                    </p>
                                    <p className="text-xs text-gray-500">{notification.time}</p>
                                </div>
                            </div>
                        ))}
                    <div className="text-gray-500 text-sm mt-4 mb-2">Yesterday</div>
                    {notifications
                        .filter((n) => ['4h ago', '9h ago'].includes(n.time))
                        .map((notification) => (
                        <div
                                key={notification.id}
                                className={`flex items-start gap-2 p-2 ${notification.id==1 ? "bg-primary-50":""}  rounded-lg`}
                            >
                                <div className="bg-primary-100 size-[36px] rounded-full flex justify-center items-center">
                                    <Image src={notification?.icon} alt="" />
                                </div>
                                <div className='max-w-[209px] w-full'>
                                    <p className="text-[11px] text-black  line-clamp-2">
                                        <span className="font-medium">{notification.user}</span>
                                        {notification.action}{' '}
                                        {notification.content && (
                                            <span className="text-gray-600">{notification.content}</span>
                                        )}
                                    </p>
                                    <p className="text-xs text-gray-500">{notification.time}</p>
                                </div>
                            </div>
                        ))}
                </div>
            </div>
        </div>
    );
};

export default NotificationPanel;