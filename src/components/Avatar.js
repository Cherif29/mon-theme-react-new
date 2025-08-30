import React, { useState } from 'react';

function Avatar({ email, size = 52 }) {
    const [fallback, setFallback] = useState(false);
    
    // Default avatar if Gravatar fails
    const defaultAvatar = '/wp-includes/images/blank.gif';
    
    // Generate local Gravatar URL without tracking parameters
    const gravatarUrl = fallback 
        ? defaultAvatar 
        : `https://gravatar.com/avatar/${email}?s=${size}&d=mp`;

    return (
        <img
            src={gravatarUrl}
            alt="User avatar"
            className="user-avatar"
            width={size}
            height={size}
            onError={() => setFallback(true)}
            loading="lazy"
        />
    );
}

export default Avatar;