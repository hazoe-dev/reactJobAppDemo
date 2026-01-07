import {
    AppBar,
    Toolbar,
    Card,
    Grid,
    Typography, CardContent, Stack, Chip,
} from "@mui/material";
import axios from "axios";
import {useEffect, useState} from 'react';


const Search = () => {
    const [post, setPost] = useState(null);

    useEffect(() => {
        const fetchInitialPosts = async () => {
            const response = await axios.get(`http://localhost:8080/posts`);
            console.log(response);
            setPost(response.data);
        }
        fetchInitialPosts();
    }, []);

    return (
        <Grid container spacing={3} sx={{p: 2}}>
            {/* Header */}
            <Grid item xs={12}>
                <AppBar position="static" elevation={1}>
                    <Toolbar>
                        <Typography variant="h6" sx={{flexGrow: 1}} align="center">
                            Job Portal
                        </Typography>
                    </Toolbar>
                </AppBar>
            </Grid>

            {/* Job cards */}
            {post?.map((p) => (
                <Grid key={p.id} item xs={12} sm={6} lg={4}>
                    <Card
                        sx={{
                            height: "100%",
                            transition: "0.3s",
                            "&:hover": {
                                transform: "translateY(-4px)",
                                boxShadow: 6,
                            },
                        }}
                    >
                        <CardContent>
                            <Typography variant="h6" fontWeight={600} gutterBottom>
                                {p.postProfile}
                            </Typography>

                            <Typography
                                variant="body2"
                                color="text.secondary"
                                sx={{
                                    display: "-webkit-box",
                                    WebkitLineClamp: 3,
                                    WebkitBoxOrient: "vertical",
                                    overflow: "hidden",
                                }}
                            >
                                {p.postDesc}
                            </Typography>

                            <Typography variant="subtitle2" mt={2}>
                                Experience: {p.reqExperience} years
                            </Typography>

                            <Stack direction="row" spacing={1} mt={2} flexWrap="wrap" alignItems="center">
                                <Typography variant="body2" fontWeight={500}>
                                    Skills:
                                </Typography>

                                {p.postTechStack?.map((s) => (
                                    <Chip key={`${p.id}-${s}`} label={s} size="small" />
                                ))}
                            </Stack>

                        </CardContent>
                    </Card>
                </Grid>
            ))}
        </Grid>
    )
}

export default Search