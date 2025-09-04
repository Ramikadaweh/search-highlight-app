import './App.css';
import { useState } from 'react';
import { articles } from './articles';
import { Box, Typography, TextField, InputAdornment, IconButton } from '@mui/material';

const App = () => {

  const [searchTerm, setSearchTerm] = useState('');

  const highlightText = (text, searchTerm) => {
    if (!searchTerm) return text;

    const regex = new RegExp(`(${searchTerm})`, 'gi');
    const parts = text.split(regex);

    return parts.map((part, index) =>
      regex.test(part) ? (
        <span key={index} className='searched_word'>
          {part}
        </span>
      ) : (
        part
      )
    );
  };

  let totalMatches = 0;
  const filteredArticles = articles.filter(article => {
    const combinedText = article.title + article.content + article.date;
    const matches = combinedText.match(new RegExp(searchTerm, 'gi'));
    if (matches) totalMatches += matches.length;
    return combinedText.toLowerCase().includes(searchTerm.toLowerCase());
  });

  return (
    <Box className="articles_main_box">
      <Typography variant="h3">Search</Typography>

      <TextField
        type="text"
        placeholder="Search ..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        InputProps={{
          endAdornment: searchTerm && (
            <InputAdornment position="end">
              <IconButton onClick={() => setSearchTerm('')} edge="end">
                x
              </IconButton>
            </InputAdornment>
          ),
        }}
      />

      {searchTerm &&
        <Typography variant="h6">
          {filteredArticles.length} articles found. {totalMatches} matches for "{searchTerm}".
        </Typography>
      }
      {filteredArticles.map(article => (
        <Box key={article.id} className="article_box">
          <Typography
            className="article_title"
            sx={{ fontWeight: 'bold', fontSize: '24px' }}
          >
            {highlightText(article.title, searchTerm)}
          </Typography>
          <Typography variant="caption">{highlightText(article.date, searchTerm)}</Typography>
          <Typography variant="body1">
            {highlightText(article.content, searchTerm)}
          </Typography>
        </Box>
      ))}
    </Box>
  );
};

export default App;

