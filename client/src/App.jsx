import React from 'react'
import { Toaster } from 'react-hot-toast'
import { Route, Routes } from 'react-router-dom'
import AuthPage from './pages/AuthPage'
import AppLayout from './components/layout/AppLayout'
import PhotosPage from './pages/PhotosPage'
import FavouritesPage from './pages/FavouritesPage'
import AlbumsPage from './pages/AlbumsPage'
import AlbumDetailPage from './pages/AlbumDetailPage'
import TrashPage from './pages/TrashPage'
import { Navigate } from 'react-router-dom'

const App = () => {
  return (
    <>
      <Toaster position='bottom-right' />

      <Routes>
        <Route path='/login' element={<AuthPage />} />

        {/* Protected Routes */}
        <Route element={AppLayout} />
        <Route path="/" element={<PhotosPage />} />
        <Route path="/favourites" element={FavouritesPage} />
        <Route path="/albums" element={<AlbumsPage />} />
        <Route path="/albums/:id" element={<AlbumDetailPage />} />
        <Route path="/trash" element={TrashPage} />

        {/*Fallback*/}
        <Route path="*" element={<Navigate to="/" replace />} />


      </Routes>
    </>
  )
}

export default App