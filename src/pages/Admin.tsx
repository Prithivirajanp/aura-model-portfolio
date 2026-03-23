import React, { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { motion } from 'framer-motion';

export const Admin = () => {
    const [session, setSession] = useState<any>(null);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('');

    // Dashboard State
    const [activeTab, setActiveTab] = useState<'projects' | 'gallery' | 'brands' | 'profile'>('projects');

    const [projects, setProjects] = useState<any[]>([]);
    const [editingId, setEditingId] = useState<string | null>(null);

    const [gallery, setGallery] = useState<any[]>([]);
    const [editingGalleryId, setEditingGalleryId] = useState<string | null>(null);

    const [brands, setBrands] = useState<any[]>([]);
    const [editingBrandId, setEditingBrandId] = useState<string | null>(null);

    // Form states - Projects
    const [title, setTitle] = useState('');
    const [brand, setBrand] = useState('');
    const [category, setCategory] = useState('Fashion');
    const [year, setYear] = useState(new Date().getFullYear().toString());
    const [description, setDescription] = useState('');
    const [file, setFile] = useState<File | null>(null);

    // Form states - Gallery
    const [galleryCaption, setGalleryCaption] = useState('');
    const [galleryFile, setGalleryFile] = useState<File | null>(null);

    // Form states - Brands
    const [brandName, setBrandName] = useState('');
    const [brandFile, setBrandFile] = useState<File | null>(null);

    // Form states - Model Profile Settings
    const [profileId, setProfileId] = useState<string | null>(null);
    const [profileFile, setProfileFile] = useState<File | null>(null);
    const [currentHeroImage, setCurrentHeroImage] = useState('');
    const [instagramUrl, setInstagramUrl] = useState('');
    const [twitterUrl, setTwitterUrl] = useState('');
    const [youtubeUrl, setYoutubeUrl] = useState('');
    const [profileName, setProfileName] = useState('');
    const [bio, setBio] = useState('');
    const [height, setHeight] = useState('');
    const [location, setLocation] = useState('');
    const [experience, setExperience] = useState('');
    const [languages, setLanguages] = useState('');
    const [currentHomeVideo, setCurrentHomeVideo] = useState('');
    const [homeVideoFile, setHomeVideoFile] = useState<File | null>(null);

    useEffect(() => {
        supabase.auth.getSession().then(({ data: { session } }) => {
            setSession(session);
        });

        const {
            data: { subscription },
        } = supabase.auth.onAuthStateChange((_event, session) => {
            setSession(session);
        });

        return () => subscription.unsubscribe();
    }, []);

    useEffect(() => {
        if (session) {
            fetchProjects();
            fetchGallery();
            fetchBrands();
            fetchProfile();
        }
    }, [session]);

    const fetchProjects = async () => {
        const { data } = await supabase.from('projects').select('*').order('created_at', { ascending: false });
        if (data) setProjects(data);
    };

    const fetchGallery = async () => {
        const { data } = await supabase.from('gallery').select('*').order('created_at', { ascending: false });
        if (data) setGallery(data);
    };

    const fetchBrands = async () => {
        const { data } = await supabase.from('brands').select('*').order('created_at', { ascending: false });
        if (data) setBrands(data);
    };

    const fetchProfile = async () => {
        const { data, error } = await supabase.from('model_profile').select('*').limit(1).single();
        if (data) {
            setProfileId(data.id);
            setCurrentHeroImage(data.hero_image);
            setInstagramUrl(data.instagram_url || '');
            setTwitterUrl(data.twitter_url || '');
            setYoutubeUrl(data.youtube_url || '');
            setProfileName(data.name || '');
            setBio(data.bio || '');
            setHeight(data.height || '');
            setLocation(data.location || '');
            setExperience(data.experience || '');
            setLanguages(data.languages || '');
            setCurrentHomeVideo(data.home_video || '');
        }
    };

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setMessage('');
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) setMessage(error.message);
        setLoading(false);
    };

    const handleLogout = async () => {
        await supabase.auth.signOut();
    };

    // --- PROJECT HANDLERS ---
    const resetProjectForm = () => {
        setEditingId(null);
        setTitle('');
        setBrand('');
        setDescription('');
        setFile(null);
    };

    const handleProjectDelete = async (id: string, thumbnailPath: string) => {
        if (!window.confirm("Are you sure you want to delete this project?")) return;
        try {
            await supabase.from('projects').delete().eq('id', id);
            const fileName = thumbnailPath.split('/').pop();
            if (fileName) {
                await supabase.storage.from('portfolio-images').remove([fileName]);
            }
            fetchProjects();
            if (editingId === id) resetProjectForm();
            setMessage('Project deleted successfully.');
        } catch (e: any) {
            setMessage(`Delete Failed: ${e.message}`);
        }
    };

    const handleProjectEdit = (project: any) => {
        setEditingId(project.id);
        setTitle(project.title);
        setBrand(project.brand);
        setCategory(project.category);
        setYear(project.year);
        setDescription(project.description);
        setFile(null);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleSubmitProject = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setMessage('');

        try {
            let publicUrl = editingId ? projects.find(p => p.id === editingId)?.thumbnail : '';

            if (file) {
                const fileExt = file.name.split('.').pop();
                const filePath = `${Math.random()}.${fileExt}`;
                const { error: uploadError } = await supabase.storage.from('portfolio-images').upload(filePath, file);
                if (uploadError) throw new Error(`Storage Upload Failed - ${uploadError.message}`);
                const { data: { publicUrl: newUrl } } = supabase.storage.from('portfolio-images').getPublicUrl(filePath);
                publicUrl = newUrl;
            } else if (!editingId) {
                throw new Error('Please select an image file for the new project.');
            }

            if (editingId) {
                const { error: updateError } = await supabase.from('projects')
                    .update({ title, brand, category, year, description, ...(file ? { thumbnail: publicUrl } : {}) })
                    .eq('id', editingId);
                if (updateError) throw new Error(`Database Update Failed - ${updateError.message}`);
                setMessage('Project successfully updated!');
            } else {
                const { error: insertError } = await supabase.from('projects')
                    .insert([{ title, brand, category, year, description, thumbnail: publicUrl }]);
                if (insertError) throw new Error(`Database Save Failed - ${insertError.message}`);
                setMessage('Project successfully added!');
            }
            resetProjectForm();
            fetchProjects();
        } catch (error: any) {
            setMessage(`Error: ${error.message}`);
        } finally {
            setLoading(false);
        }
    };

    // --- GALLERY HANDLERS ---
    const resetGalleryForm = () => {
        setEditingGalleryId(null);
        setGalleryCaption('');
        setGalleryFile(null);
    };

    const handleGalleryDelete = async (id: string, imagePath: string) => {
        if (!window.confirm("Are you sure you want to delete this gallery image?")) return;
        try {
            await supabase.from('gallery').delete().eq('id', id);
            const fileName = imagePath.split('/').pop();
            if (fileName) {
                await supabase.storage.from('portfolio-images').remove([fileName]);
            }
            fetchGallery();
            if (editingGalleryId === id) resetGalleryForm();
            setMessage('Gallery image deleted successfully.');
        } catch (e: any) {
            setMessage(`Delete Failed: ${e.message}`);
        }
    };

    const handleGalleryEdit = (item: any) => {
        setEditingGalleryId(item.id);
        setGalleryCaption(item.caption);
        setGalleryFile(null);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleSubmitGallery = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setMessage('');

        try {
            let publicUrl = editingGalleryId ? gallery.find(g => g.id === editingGalleryId)?.image_url : '';

            if (galleryFile) {
                const fileExt = galleryFile.name.split('.').pop();
                const filePath = `${Math.random()}.${fileExt}`;
                const { error: uploadError } = await supabase.storage.from('portfolio-images').upload(filePath, galleryFile);
                if (uploadError) throw new Error(`Storage Upload Failed - ${uploadError.message}`);
                const { data: { publicUrl: newUrl } } = supabase.storage.from('portfolio-images').getPublicUrl(filePath);
                publicUrl = newUrl;
            } else if (!editingGalleryId) {
                throw new Error('Please select an image file for the new gallery item.');
            }

            if (editingGalleryId) {
                const { error: updateError } = await supabase.from('gallery')
                    .update({ caption: galleryCaption, ...(galleryFile ? { image_url: publicUrl } : {}) })
                    .eq('id', editingGalleryId);
                if (updateError) throw new Error(`Database Update Failed - ${updateError.message}`);
                setMessage('Gallery item successfully updated!');
            } else {
                const { error: insertError } = await supabase.from('gallery')
                    .insert([{ caption: galleryCaption, image_url: publicUrl }]);
                if (insertError) throw new Error(`Database Save Failed - ${insertError.message}`);
                setMessage('Gallery item successfully added!');
            }
            resetGalleryForm();
            fetchGallery();
        } catch (error: any) {
            setMessage(`Error: ${error.message}`);
        } finally {
            setLoading(false);
        }
    };

    // --- BRAND HANDLERS ---
    const resetBrandForm = () => {
        setEditingBrandId(null);
        setBrandName('');
        setBrandFile(null);
    };

    const handleBrandDelete = async (id: string, imagePath: string) => {
        if (!window.confirm("Are you sure you want to delete this Brand?")) return;
        try {
            await supabase.from('brands').delete().eq('id', id);
            const fileName = imagePath.split('/').pop();
            if (fileName) {
                await supabase.storage.from('portfolio-images').remove([fileName]);
            }
            fetchBrands();
            if (editingBrandId === id) resetBrandForm();
            setMessage('Brand Collaboration deleted successfully.');
        } catch (e: any) {
            setMessage(`Delete Failed: ${e.message}`);
        }
    };

    const handleBrandEdit = (item: any) => {
        setEditingBrandId(item.id);
        setBrandName(item.name);
        setBrandFile(null);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleSubmitBrand = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setMessage('');

        try {
            let publicUrl = editingBrandId ? brands.find(b => b.id === editingBrandId)?.logo : '';

            if (brandFile) {
                const fileExt = brandFile.name.split('.').pop();
                const filePath = `${Math.random()}.${fileExt}`;
                const { error: uploadError } = await supabase.storage.from('portfolio-images').upload(filePath, brandFile);
                if (uploadError) throw new Error(`Storage Upload Failed - ${uploadError.message}`);
                const { data: { publicUrl: newUrl } } = supabase.storage.from('portfolio-images').getPublicUrl(filePath);
                publicUrl = newUrl;
            } else if (!editingBrandId) {
                throw new Error('Please select an image file for the brand logo.');
            }

            if (editingBrandId) {
                const { error: updateError } = await supabase.from('brands')
                    .update({ name: brandName, ...(brandFile ? { logo: publicUrl } : {}) })
                    .eq('id', editingBrandId);
                if (updateError) throw new Error(`Database Update Failed - ${updateError.message}`);
                setMessage('Brand successfully updated!');
            } else {
                const { error: insertError } = await supabase.from('brands')
                    .insert([{ name: brandName, logo: publicUrl }]);
                if (insertError) throw new Error(`Database Save Failed - ${insertError.message}`);
                setMessage('Brand successfully added!');
            }
            resetBrandForm();
            fetchBrands();
        } catch (error: any) {
            setMessage(`Error: ${error.message}`);
        } finally {
            setLoading(false);
        }
    };

    // --- PROFILE HANDLERS ---
    const handleSubmitProfile = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setMessage('');

        try {
            let heroUrl = currentHeroImage;
            let videoUrl = currentHomeVideo;

            // Upload Hero Image if provided
            if (profileFile) {
                const fileExt = profileFile.name.split('.').pop();
                const filePath = `hero_${Math.random()}.${fileExt}`;
                const { error: uploadError } = await supabase.storage.from('portfolio-images').upload(filePath, profileFile);
                if (uploadError) throw new Error(`Storage Upload Failed for image - ${uploadError.message}`);
                const { data: { publicUrl: newUrl } } = supabase.storage.from('portfolio-images').getPublicUrl(filePath);
                heroUrl = newUrl;
            } else if (!heroUrl) {
                throw new Error('Please select an image file for the Hero image.');
            }

            // Upload Video if provided
            if (homeVideoFile) {
                const fileExt = homeVideoFile.name.split('.').pop();
                const filePath = `video_${Math.random()}.${fileExt}`;
                const { error: uploadError } = await supabase.storage.from('portfolio-images').upload(filePath, homeVideoFile, {
                    contentType: homeVideoFile.type || 'video/mp4'
                });
                if (uploadError) throw new Error(`Storage Upload Failed for video - ${uploadError.message}`);
                const { data: { publicUrl: newUrl } } = supabase.storage.from('portfolio-images').getPublicUrl(filePath);
                videoUrl = newUrl;
            }

            const profileData = {
                hero_image: heroUrl,
                instagram_url: instagramUrl,
                twitter_url: twitterUrl,
                youtube_url: youtubeUrl,
                name: profileName,
                bio: bio,
                height: height,
                location: location,
                experience: experience,
                languages: languages,
                home_video: videoUrl
            };

            if (profileId) {
                const { error: updateError } = await supabase.from('model_profile')
                    .update(profileData)
                    .eq('id', profileId);
                if (updateError) throw new Error(`Update Failed - ${updateError.message}`);
            } else {
                const { error: insertError } = await supabase.from('model_profile')
                    .insert([profileData]);
                if (insertError) throw new Error(`Save Failed - ${insertError.message}`);
            }
            setMessage('Model Profile successfully updated!');
            setCurrentHeroImage(heroUrl);
            setCurrentHomeVideo(videoUrl);
            setProfileFile(null);
            setHomeVideoFile(null);
            fetchProfile(); // Refresh ID if it was an insert
        } catch (error: any) {
            setMessage(`Error: ${error.message}`);
        } finally {
            setLoading(false);
        }
    };


    if (!session) {
        return (
            <div className="min-h-screen pt-32 pb-32 px-6 flex items-center justify-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="max-w-md w-full bg-surface/30 p-8 rounded-lg border border-white/10"
                >
                    <h2 className="text-3xl font-serif font-bold text-center mb-8">Admin Access</h2>
                    {message && <p className="text-red-500 text-sm mb-4 text-center">{message}</p>}
                    <form onSubmit={handleLogin} className="space-y-4">
                        <div>
                            <label className="block text-xs uppercase tracking-widest text-muted mb-2">Email</label>
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full bg-black/50 border border-white/10 p-3 rounded text-white focus:outline-none focus:border-gold"
                                required
                            />
                        </div>
                        <div>
                            <label className="block text-xs uppercase tracking-widest text-muted mb-2">Password</label>
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full bg-black/50 border border-white/10 p-3 rounded text-white focus:outline-none focus:border-gold"
                                required
                            />
                        </div>
                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-gold text-black py-3 uppercase tracking-widest font-bold text-xs mt-6 hover:bg-white transition-colors"
                        >
                            {loading ? 'Authenticating...' : 'Login'}
                        </button>
                    </form>
                </motion.div>
            </div>
        );
    }

    return (
        <div className="pt-32 pb-32 px-6">
            <div className="max-w-4xl mx-auto">
                <div className="flex justify-between items-center mb-12 border-b border-white/10 pb-6">
                    <h1 className="text-4xl font-serif font-bold">Admin Dashboard</h1>
                    <button
                        onClick={handleLogout}
                        className="text-xs uppercase tracking-widest text-muted hover:text-white transition-colors border border-white/10 px-4 py-2 rounded"
                    >
                        Logout
                    </button>
                </div>

                <div className="flex gap-4 mb-8 overflow-x-auto pb-2">
                    <button
                        onClick={() => { setActiveTab('projects'); setMessage(''); }}
                        className={`text-xs uppercase tracking-widest font-bold pb-2 border-b-2 transition-all duration-300 whitespace-nowrap ${activeTab === 'projects' ? 'border-gold text-gold' : 'border-transparent text-muted hover:text-white'}`}
                    >
                        Projects
                    </button>
                    <button
                        onClick={() => { setActiveTab('gallery'); setMessage(''); }}
                        className={`text-xs uppercase tracking-widest font-bold pb-2 border-b-2 transition-all duration-300 whitespace-nowrap ${activeTab === 'gallery' ? 'border-gold text-gold' : 'border-transparent text-muted hover:text-white'}`}
                    >
                        Media Gallery
                    </button>
                    <button
                        onClick={() => { setActiveTab('brands'); setMessage(''); }}
                        className={`text-xs uppercase tracking-widest font-bold pb-2 border-b-2 transition-all duration-300 whitespace-nowrap ${activeTab === 'brands' ? 'border-gold text-gold' : 'border-transparent text-muted hover:text-white'}`}
                    >
                        Brand Collabs
                    </button>
                    <button
                        onClick={() => { setActiveTab('profile'); setMessage(''); }}
                        className={`text-xs uppercase tracking-widest font-bold pb-2 border-b-2 transition-all duration-300 whitespace-nowrap ${activeTab === 'profile' ? 'border-gold text-gold' : 'border-transparent text-muted hover:text-white'}`}
                    >
                        Site Profile & Video
                    </button>
                </div>

                {message && (
                    <div className={`p-4 mb-6 rounded ${message.includes('Error') || message.includes('Failed') ? 'bg-red-500/10 text-red-500' : 'bg-green-500/10 text-green-500'}`}>
                        {message}
                    </div>
                )}

                {activeTab === 'projects' && (
                    <>
                        {/* PROJECTS FORM */}
                        <div className="bg-surface/30 p-8 rounded-lg border border-white/10 mb-12">
                            <div className="flex justify-between items-center mb-6">
                                <h2 className="text-xl font-bold">{editingId ? 'Edit Project' : 'Add New Project'}</h2>
                                {editingId && (
                                    <button onClick={resetProjectForm} type="button" className="text-xs text-gold uppercase tracking-widest hover:text-white">
                                        Cancel Edit
                                    </button>
                                )}
                            </div>
                            <form onSubmit={handleSubmitProject} className="space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-xs uppercase tracking-widest text-muted mb-2">Title</label>
                                        <input required value={title} onChange={e => setTitle(e.target.value.toUpperCase())} className="w-full bg-black/50 border border-white/10 p-3 rounded focus:border-gold" />
                                    </div>
                                    <div>
                                        <label className="block text-xs uppercase tracking-widest text-muted mb-2">Brand</label>
                                        <input required value={brand} onChange={e => setBrand(e.target.value.toUpperCase())} className="w-full bg-black/50 border border-white/10 p-3 rounded focus:border-gold" />
                                    </div>
                                    <div>
                                        <label className="block text-xs uppercase tracking-widest text-muted mb-2">Category</label>
                                        <select value={category} onChange={e => setCategory(e.target.value)} className="w-full bg-black/50 border border-white/10 p-3 rounded focus:border-gold [&>option]:bg-black">
                                            {['TV Ads', 'Fashion', 'Jewelry Ads', 'Clothing Ads', 'Commercials'].map(cat => (
                                                <option key={cat} value={cat}>{cat}</option>
                                            ))}
                                        </select>
                                    </div>
                                    <div>
                                        <label className="block text-xs uppercase tracking-widest text-muted mb-2">Year</label>
                                        <input required value={year} onChange={e => setYear(e.target.value)} className="w-full bg-black/50 border border-white/10 p-3 rounded focus:border-gold" />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-xs uppercase tracking-widest text-muted mb-2">Description</label>
                                    <textarea required rows={4} value={description} onChange={e => setDescription(e.target.value)} className="w-full bg-black/50 border border-white/10 p-3 rounded focus:border-gold" />
                                </div>
                                <div>
                                    <label className="block text-xs uppercase tracking-widest text-muted mb-2">Thumbnail Image {editingId && '(Optional: Leave blank to keep current)'}</label>
                                    <input type="file" accept="image/*" onChange={e => setFile(e.target.files ? e.target.files[0] : null)} className="w-full bg-black/50 border border-white/10 p-3 rounded focus:border-gold file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-xs file:font-semibold file:bg-gold file:text-black hover:file:bg-white" />
                                </div>
                                <button type="submit" disabled={loading} className="mt-8 bg-gold text-black px-8 py-3 text-xs uppercase tracking-widest font-bold hover:bg-white transition-colors">
                                    {loading ? 'Processing...' : (editingId ? 'Update Project' : 'Add Project')}
                                </button>
                            </form>
                        </div>
                        {/* PROJECTS LIST */}
                        <div>
                            <h2 className="text-2xl font-serif font-bold mb-6">Existing Projects</h2>
                            {projects.length === 0 ? <p className="text-muted italic">No projects found.</p> : (
                                <div className="grid gap-4">
                                    {projects.map(proj => (
                                        <div key={proj.id} className="bg-surface/20 border border-white/5 p-4 rounded flex items-center justify-between gap-4">
                                            <div className="flex items-center gap-4">
                                                <img src={proj.thumbnail} alt={proj.title} className="w-16 h-16 object-cover rounded" />
                                                <div>
                                                    <h3 className="font-bold">{proj.title}</h3>
                                                    <p className="text-xs text-muted uppercase tracking-widest">{proj.category} • {proj.brand}</p>
                                                </div>
                                            </div>
                                            <div className="flex gap-2">
                                                <button onClick={() => handleProjectEdit(proj)} className="px-4 py-2 border border-gold text-gold text-xs uppercase tracking-widest hover:bg-gold hover:text-black transition-colors rounded">Edit</button>
                                                <button onClick={() => handleProjectDelete(proj.id, proj.thumbnail)} className="px-4 py-2 border border-red-500/50 text-red-400 text-xs uppercase tracking-widest hover:bg-red-500 hover:text-white transition-colors rounded">Delete</button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </>
                )}

                {activeTab === 'gallery' && (
                    <>
                        {/* GALLERY FORM */}
                        <div className="bg-surface/30 p-8 rounded-lg border border-white/10 mb-12">
                            <div className="flex justify-between items-center mb-6">
                                <h2 className="text-xl font-bold">{editingGalleryId ? 'Edit Gallery Image' : 'Add New Gallery Image'}</h2>
                                {editingGalleryId && (
                                    <button onClick={resetGalleryForm} type="button" className="text-xs text-gold uppercase tracking-widest hover:text-white">
                                        Cancel Edit
                                    </button>
                                )}
                            </div>
                            <form onSubmit={handleSubmitGallery} className="space-y-6">
                                <div>
                                    <label className="block text-xs uppercase tracking-widest text-muted mb-2">Caption (Shows on Hover)</label>
                                    <input required value={galleryCaption} onChange={e => setGalleryCaption(e.target.value.toUpperCase())} className="w-full bg-black/50 border border-white/10 p-3 rounded focus:border-gold" />
                                </div>
                                <div>
                                    <label className="block text-xs uppercase tracking-widest text-muted mb-2">Image {editingGalleryId && '(Optional: Leave blank to keep current)'}</label>
                                    <input type="file" accept="image/*" onChange={e => setGalleryFile(e.target.files ? e.target.files[0] : null)} className="w-full bg-black/50 border border-white/10 p-3 rounded focus:border-gold file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-xs file:font-semibold file:bg-gold file:text-black hover:file:bg-white" />
                                </div>
                                <button type="submit" disabled={loading} className="mt-8 bg-gold text-black px-8 py-3 text-xs uppercase tracking-widest font-bold hover:bg-white transition-colors">
                                    {loading ? 'Processing...' : (editingGalleryId ? 'Update Gallery Image' : 'Add Gallery Image')}
                                </button>
                            </form>
                        </div>
                        {/* GALLERY LIST */}
                        <div>
                            <h2 className="text-2xl font-serif font-bold mb-6">Existing Gallery Images</h2>
                            {gallery.length === 0 ? <p className="text-muted italic">No gallery images found.</p> : (
                                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                    {gallery.map(item => (
                                        <div key={item.id} className="bg-surface/20 border border-white/5 p-4 rounded flex flex-col items-center gap-4">
                                            <img src={item.image_url} alt={item.caption} className="w-full aspect-square object-cover rounded" />
                                            <div className="w-full text-center">
                                                <p className="text-[10px] uppercase font-bold tracking-widest truncate">{item.caption}</p>
                                            </div>
                                            <div className="flex gap-2 w-full">
                                                <button onClick={() => handleGalleryEdit(item)} className="flex-1 py-1 border border-gold text-gold text-xs uppercase hover:bg-gold hover:text-black transition-colors rounded">Edit</button>
                                                <button onClick={() => handleGalleryDelete(item.id, item.image_url)} className="flex-1 py-1 border border-red-500/50 text-red-400 text-xs uppercase hover:bg-red-500 hover:text-white transition-colors rounded">Del</button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </>
                )}

                {activeTab === 'brands' && (
                    <>
                        {/* BRANDS FORM */}
                        <div className="bg-surface/30 p-8 rounded-lg border border-white/10 mb-12">
                            <div className="flex justify-between items-center mb-6">
                                <h2 className="text-xl font-bold">{editingBrandId ? 'Edit Brand' : 'Add New Brand Collab'}</h2>
                                {editingBrandId && (
                                    <button onClick={resetBrandForm} type="button" className="text-xs text-gold uppercase tracking-widest hover:text-white">
                                        Cancel Edit
                                    </button>
                                )}
                            </div>
                            <form onSubmit={handleSubmitBrand} className="space-y-6">
                                <div>
                                    <label className="block text-xs uppercase tracking-widest text-muted mb-2">Brand Name</label>
                                    <input required value={brandName} onChange={e => setBrandName(e.target.value.toUpperCase())} className="w-full bg-black/50 border border-white/10 p-3 rounded focus:border-gold" />
                                </div>
                                <div>
                                    <label className="block text-xs uppercase tracking-widest text-muted mb-2">Brand Image/Logo {editingBrandId && '(Optional: Leave blank to keep current)'}</label>
                                    <input type="file" accept="image/*" onChange={e => setBrandFile(e.target.files ? e.target.files[0] : null)} className="w-full bg-black/50 border border-white/10 p-3 rounded focus:border-gold file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-xs file:font-semibold file:bg-gold file:text-black hover:file:bg-white" />
                                </div>
                                <button type="submit" disabled={loading} className="mt-8 bg-gold text-black px-8 py-3 text-xs uppercase tracking-widest font-bold hover:bg-white transition-colors">
                                    {loading ? 'Processing...' : (editingBrandId ? 'Update Brand' : 'Add Brand Collaboration')}
                                </button>
                            </form>
                        </div>
                        {/* BRANDS LIST */}
                        <div>
                            <h2 className="text-2xl font-serif font-bold mb-6">Existing Brand Collabs</h2>
                            {brands.length === 0 ? <p className="text-muted italic">No brand collaborations found.</p> : (
                                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                    {brands.map(brand => (
                                        <div key={brand.id} className="bg-surface/20 border border-white/5 p-4 rounded flex flex-col items-center gap-4">
                                            <img src={brand.logo} alt={brand.name} className="w-full aspect-square object-cover rounded" />
                                            <div className="w-full text-center">
                                                <p className="text-[10px] uppercase font-bold tracking-widest truncate">{brand.name}</p>
                                            </div>
                                            <div className="flex gap-2 w-full">
                                                <button onClick={() => handleBrandEdit(brand)} className="flex-1 py-1 border border-gold text-gold text-xs uppercase hover:bg-gold hover:text-black transition-colors rounded">Edit</button>
                                                <button onClick={() => handleBrandDelete(brand.id, brand.logo)} className="flex-1 py-1 border border-red-500/50 text-red-400 text-xs uppercase hover:bg-red-500 hover:text-white transition-colors rounded">Del</button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </>
                )}

                {activeTab === 'profile' && (
                    <>
                        <div className="bg-surface/30 p-8 rounded-lg border border-white/10 mb-12">
                            <h2 className="text-xl font-bold mb-6">Site Profile & Video Settings</h2>
                            <p className="text-xs text-muted mb-8 italic">Manage the main hero image, text statistics, and the showcase video prominently displayed on the Home page.</p>
                            <form onSubmit={handleSubmitProfile} className="space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-xs uppercase tracking-widest text-muted mb-2">Model Name</label>
                                        <input value={profileName} onChange={e => setProfileName(e.target.value)} placeholder="e.g. Aura Vance" className="w-full bg-black/50 border border-white/10 p-3 rounded focus:border-gold" />
                                    </div>
                                    <div>
                                        <label className="block text-xs uppercase tracking-widest text-muted mb-2">Height</label>
                                        <input value={height} onChange={e => setHeight(e.target.value)} placeholder="e.g. 5'10&quot; / 178cm" className="w-full bg-black/50 border border-white/10 p-3 rounded focus:border-gold" />
                                    </div>
                                    <div>
                                        <label className="block text-xs uppercase tracking-widest text-muted mb-2">Location</label>
                                        <input value={location} onChange={e => setLocation(e.target.value)} placeholder="e.g. New York / Paris" className="w-full bg-black/50 border border-white/10 p-3 rounded focus:border-gold" />
                                    </div>
                                    <div>
                                        <label className="block text-xs uppercase tracking-widest text-muted mb-2">Experience</label>
                                        <input value={experience} onChange={e => setExperience(e.target.value)} placeholder="e.g. 8+ Years" className="w-full bg-black/50 border border-white/10 p-3 rounded focus:border-gold" />
                                    </div>
                                    <div>
                                        <label className="block text-xs uppercase tracking-widest text-muted mb-2">Languages</label>
                                        <input value={languages} onChange={e => setLanguages(e.target.value)} placeholder="e.g. English, French" className="w-full bg-black/50 border border-white/10 p-3 rounded focus:border-gold" />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-xs uppercase tracking-widest text-muted mb-2">Bio / Description</label>
                                    <textarea rows={4} value={bio} onChange={e => setBio(e.target.value)} placeholder="A professional advertisement model..." className="w-full bg-black/50 border border-white/10 p-3 rounded focus:border-gold" />
                                </div>

                                <div className="pt-4 border-t border-white/10 mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
                                    <div>
                                        <label className="block text-xs uppercase tracking-widest text-muted mb-2">Instagram Link</label>
                                        <input value={instagramUrl} onChange={e => setInstagramUrl(e.target.value)} type="url" placeholder="https://instagram.com/..." className="w-full bg-black/50 border border-white/10 p-3 rounded focus:border-gold" />
                                    </div>
                                    <div>
                                        <label className="block text-xs uppercase tracking-widest text-muted mb-2">Twitter Link</label>
                                        <input value={twitterUrl} onChange={e => setTwitterUrl(e.target.value)} type="url" placeholder="https://twitter.com/..." className="w-full bg-black/50 border border-white/10 p-3 rounded focus:border-gold" />
                                    </div>
                                    <div>
                                        <label className="block text-xs uppercase tracking-widest text-muted mb-2">YouTube Link</label>
                                        <input value={youtubeUrl} onChange={e => setYoutubeUrl(e.target.value)} type="url" placeholder="https://youtube.com/..." className="w-full bg-black/50 border border-white/10 p-3 rounded focus:border-gold" />
                                    </div>
                                </div>

                                <div className="pt-8 mt-8 border-t border-white/10 grid grid-cols-1 md:grid-cols-2 gap-8">
                                    {/* Hero Image */}
                                    <div className="bg-black/30 p-4 rounded-lg border border-white/5">
                                        <label className="block text-xs uppercase tracking-widest text-gold mb-2">Model Tab: Main Hero Image {currentHeroImage && '(Optional)'}</label>
                                        {currentHeroImage && (
                                            <div className="mb-4">
                                                <img src={currentHeroImage} alt="Current Hero" className="w-full h-48 object-cover rounded border border-white/10" />
                                            </div>
                                        )}
                                        <input type="file" accept="image/*" onChange={e => setProfileFile(e.target.files ? e.target.files[0] : null)} className="w-full bg-black/50 border border-white/10 p-2 rounded focus:border-gold file:mr-4 file:py-1 file:px-3 file:rounded-full file:border-0 file:text-xs file:font-semibold file:bg-gold file:text-black hover:file:bg-white" />
                                    </div>

                                    {/* Home Video */}
                                    <div className="bg-black/30 p-4 rounded-lg border border-white/5">
                                        <label className="block text-xs uppercase tracking-widest text-gold mb-2">Home Tab: Background Video file {currentHomeVideo && '(Optional)'}</label>
                                        {currentHomeVideo && (
                                            <div className="mb-4">
                                                <video
                                                    src={currentHomeVideo}
                                                    autoPlay muted loop playsInline
                                                    className="w-full h-48 object-cover rounded border border-white/10"
                                                />
                                            </div>
                                        )}
                                        <input type="file" accept="video/mp4,video/webm" onChange={e => setHomeVideoFile(e.target.files ? e.target.files[0] : null)} className="w-full bg-black/50 border border-white/10 p-2 rounded focus:border-gold file:mr-4 file:py-1 file:px-3 file:rounded-full file:border-0 file:text-xs file:font-semibold file:bg-gold file:text-black hover:file:bg-white" />
                                        <p className="text-[10px] text-muted mt-2 mt-4 italic">Recommended: Under 5MB. Highly compressed MP4.</p>
                                    </div>
                                </div>

                                <button type="submit" disabled={loading} className="mt-8 bg-gold text-black px-8 py-3 w-full md:w-auto text-xs uppercase tracking-widest font-bold hover:bg-white transition-colors">
                                    {loading ? 'Saving Settings...' : 'Save Profile & Video Settings'}
                                </button>
                            </form>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
};
