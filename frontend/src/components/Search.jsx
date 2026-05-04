import React, { useState } from 'react'
import { Input } from './ui/input'
import { Button } from './ui/button'
import axios from 'axios'
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar'
import { Link } from 'react-router-dom'
import { Loader2 } from 'lucide-react'

const Search = () => {
    const [query, setQuery] = useState("");
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(false);

    const searchHandler = async () => {
        if (!query) return;
        setLoading(true);
        try {
            const res = await axios.get(`${import.meta.env.VITE_APP_BASE_URL}/api/v1/user/search?query=${query}`, { withCredentials: true });
            if (res.data.success) {
                setUsers(res.data.users);
            }
        } catch (error) {
            console.log(error);
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className='flex-1 p-4 md:p-8 overflow-y-auto'>
            <div className='max-w-xl mx-auto'>
                <h1 className='font-bold text-2xl mb-8'>Search</h1>
                <div className='flex gap-2 mb-8'>
                    <Input
                        type="text"
                        placeholder="Search users..."
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        onKeyUp={(e) => e.key === 'Enter' && searchHandler()}
                    />
                    <Button onClick={searchHandler} disabled={loading}>
                        {loading ? <Loader2 className='mr-2 h-4 w-4 animate-spin' /> : "Search"}
                    </Button>
                </div>

                <div className='flex flex-col gap-4'>
                    {
                        users.length > 0 ? (
                            users.map((user) => (
                                <Link to={`/profile/${user._id}`} key={user._id} className='flex items-center gap-3 hover:bg-gray-100 p-2 rounded-lg'>
                                    <Avatar>
                                        <AvatarImage src={user.profilePicture} />
                                        <AvatarFallback>CN</AvatarFallback>
                                    </Avatar>
                                    <div className='flex flex-col'>
                                        <span className='font-bold'>{user.username}</span>
                                        <span className='text-xs text-gray-500'>{user.bio || "No bio available"}</span>
                                    </div>
                                </Link>
                            ))
                        ) : query && !loading ? (
                            <p className='text-center text-gray-500'>No users found</p>
                        ) : null
                    }
                </div>
            </div>
        </div>
    )
}

export default Search
