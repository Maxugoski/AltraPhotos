import React from 'react'
import { Outlet } from 'react-router-dom'

const AppLayout = () => {
    return (
        <div>
            <P>navbar</P>
            <p>sidebar</p>

            <main classname='app-main-content'>
                <Outlet />
            </main>
        </div>

    )
}

export default AppLayout