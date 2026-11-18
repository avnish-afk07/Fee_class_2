
import React, { useState, useEffect, useRef } from "react";

const InfiniteScroll = () => {
    const [users, setUsers] = useState([]);
    const [skip, setSkip] = useState(0);
    const [hasmore, sethasmore] = useState(true);
    const [loading, setLoading] = useState(false);

    const lastuser = useRef(null);

    const fetchuser = () => {
        if (!hasmore || loading) return;

        setLoading(true);

        fetch(`https://dummyjson.com/users?limit=30&skip=${skip}`)
            .then(res => res.json())
            .then(data => {
                setUsers(prev => [...prev, ...data.users]);
                setSkip(prev => prev + data.users.length);

                if (skip + data.users.length >= data.total) {
                    sethasmore(false);
                }
            })
            .finally(() => setLoading(false));
    };

    useEffect(() => {
        fetchuser();
    }, []);

    useEffect(() => {
        const observer = new IntersectionObserver(entries => {
            if (entries[0].isIntersecting && hasmore && !loading) {
                fetchuser();
            }
        });

        if (lastuser.current) {
            observer.observe(lastuser.current);
        }

        return () => observer.disconnect();

    }, [users, hasmore, loading]);

    return (
        <>
            <h1>Infinite Scrolling</h1>

            {users.map((user, index) => (
                <li
                    key={user.id}
                    ref={index === users.length - 1 ? lastuser : null}
                >
                    {user.firstName} {user.lastName}
                </li>
            ))}

            {loading && <p>Loading...</p>}

            {!hasmore && <p>No more users!</p>}
        </>
    );
};

export default InfiniteScroll;
