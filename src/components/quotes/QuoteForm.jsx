import { useState } from 'react';
import { motion } from 'motion/react';
import usePointerGlow from '../../hooks/use-pointer-glow';
import { MAX_AUTHOR_LENGTH, MAX_TEXT_LENGTH } from '../../lib/limits';
import LoadingSpinner from '../UI/LoadingSpinner';
import classes from './QuoteForm.module.css';

const QuoteForm = ({ isLoading, error, onAddQuote }) => {
  const [author, setAuthor] = useState('');
  const [text, setText] = useState('');
  const [latin, setLatin] = useState('');

  const { glowHandlers, glowLayer } = usePointerGlow();

  function submitFormHandler(event) {
    event.preventDefault();

    if (isLoading) {
      return;
    }

    const quote = { author: author.trim(), text: text.trim() };

    if (quote.author === '' || quote.text === '') {
      return;
    }

    // Latin is optional; quotes without an original simply omit the field.
    if (latin.trim() !== '') {
      quote.latin = latin.trim();
    }

    // The page navigates away once the save succeeds, so the fields are
    // left untouched here: on failure nothing typed is lost.
    onAddQuote(quote);
  }

  return (
    <motion.div
      className={classes.card}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4 }}
      {...glowHandlers}
    >
      {glowLayer}

      <form className={classes.form} onSubmit={submitFormHandler}>
        {isLoading && (
          <div className={classes.loading}>
            <LoadingSpinner />
          </div>
        )}

        <h2 className={classes.title}>Add a Quote</h2>

        {error && (
          <p className={classes.error} role='alert'>
            {error}
          </p>
        )}

        <div className={classes.control}>
          <label htmlFor='author'>Author</label>
          <input
            type='text'
            id='author'
            value={author}
            onChange={(event) => setAuthor(event.target.value)}
            placeholder='Gaius Julius Caesar'
            autoComplete='off'
            maxLength={MAX_AUTHOR_LENGTH}
            required
          />
        </div>

        <div className={classes.control}>
          <label htmlFor='latin'>
            Latin <span className={classes.optional}>optional</span>
          </label>
          <textarea
            id='latin'
            className={classes.latin}
            value={latin}
            rows='3'
            maxLength={MAX_TEXT_LENGTH}
            onChange={(event) => setLatin(event.target.value)}
            placeholder='Alea iacta est.'
          />
        </div>

        <div className={classes.control}>
          <label htmlFor='text'>English</label>
          <textarea
            id='text'
            value={text}
            rows='3'
            maxLength={MAX_TEXT_LENGTH}
            onChange={(event) => setText(event.target.value)}
            placeholder='The die has been cast.'
            required
          />
        </div>

        <div className={classes.actions}>
          <button className='btn' disabled={isLoading}>
            {isLoading ? 'Saving…' : 'Add Quote'}
          </button>
        </div>
      </form>
    </motion.div>
  );
};

export default QuoteForm;
