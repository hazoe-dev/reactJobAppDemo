import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

import SearchIcon from "@mui/icons-material/Search";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";

import {
    Box,
    Card,
    Chip,
    Grid,
    IconButton,
    InputAdornment,
    Stack,
    TextField,
    Typography,
} from "@mui/material";

/* ================= API ================= */
const getPosts = () =>
    axios.get("http://localhost:8080/posts");

const searchPosts = (keyword) =>
    axios.get(`http://localhost:8080/posts/keyword/${keyword}`);

/* ================= PAGE ================= */
const Search = () => {
    const [query, setQuery] = useState("");
    const [posts, setPosts] = useState([]);
    const navigate = useNavigate();

    /* ---------- handlers ---------- */
    const handleSearch = (e) => {
        setQuery(e.target.value);
    };

    const handleEdit = (id) => {
        navigate("/edit", { state: { id } });
    };

    const handleDelete = async (id) => {
        try {
            await axios.delete(`http://localhost:8080/post/${id}`);
            setPosts((prev) => prev.filter((p) => p.postId !== id));
        } catch (err) {
            console.error("Delete failed:", err);
        }
    };

    /* ---------- fetch posts (debounce) ---------- */
    useEffect(() => {
        const timer = setTimeout(() => {
            const fetchPosts = async () => {
                try {
                    const response =
                        query.length > 2
                            ? await searchPosts(query)
                            : await getPosts();

                    setPosts(response.data);
                } catch (err) {
                    console.error("Fetch posts failed:", err);
                }
            };

            fetchPosts();
        }, 400);

        return () => clearTimeout(timer);
    }, [query]);

    /* ================= UI ================= */
    return (
        <Grid container spacing={3} sx={{ p: 2 }}>

            {/* 🔍 SEARCH BAR */}
            <Grid item xs={12}>
                <Box sx={{ display: "flex", justifyContent: "center", my: 2 }}>
                    <TextField
                        fullWidth
                        placeholder="Search jobs..."
                        sx={{ maxWidth: 600 }}
                        InputProps={{
                            startAdornment: (
                                <InputAdornment position="start">
                                    <SearchIcon />
                                </InputAdornment>
                            ),
                        }}
                        onChange={handleSearch}
                    />
                </Box>
            </Grid>

            {/* 📭 EMPTY STATE */}
            {posts.length === 0 && (
                <Grid item xs={12}>
                    <Typography align="center" color="text.secondary">
                        No posts found
                    </Typography>
                </Grid>
            )}

            {/* 📦 POSTS LIST */}
            {posts.map((p) => (
                <Grid key={p.postId} item xs={12} sm={6} md={4} lg={3}>
                    <Card
                        sx={{
                            p: 2,
                            height: "85%",
                            display: "flex",
                            flexDirection: "column",
                            gap: 1.5,
                            bgcolor: "#ADD8E6",
                            transition: "0.3s",
                            "&:hover": {
                                transform: "translateY(-4px)",
                                boxShadow: 6,
                            },

                        }}
                    >
                        <Typography variant="h6" fontWeight={600}>
                            {p.postProfile}
                        </Typography>

                        <Typography variant="body2" color="text.secondary">
                            {p.postDesc}
                        </Typography>

                        <Typography variant="subtitle2">
                            Experience: {p.reqExperience} years
                        </Typography>

                        <Stack direction="row" spacing={1} flexWrap="wrap" rowGap={1}>
                            {p.postTechStack?.map((s) => (
                                <Chip
                                    key={`${p.postId}-${s}`}
                                    label={s}
                                    size="small"
                                />
                            ))}
                        </Stack>

                        {/* 🔧 ACTIONS */}
                        <Stack direction="row-reverse" spacing={1} mt="auto">
                            <IconButton
                                size="small"
                                onClick={() => handleEdit(p.postId)}
                            >
                                <EditIcon />
                            </IconButton>

                            <IconButton
                                size="small"
                                color="error"
                                onClick={() => handleDelete(p.postId)}
                            >
                                <DeleteIcon />
                            </IconButton>
                        </Stack>
                    </Card>
                </Grid>
            ))}
        </Grid>
    );
};

export default Search;
