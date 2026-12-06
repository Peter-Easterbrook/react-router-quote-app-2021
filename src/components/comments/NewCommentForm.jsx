import { useEffect, useRef } from 'react';
import useHttp from '../../hooks/use-http';
import { addComment } from '../../lib/api';
import { MAX_TEXT_LENGTH } from '../../lib/limits';
import Card from '../UI/Card';
import LoadingSpinner from '../UI/LoadingSpinner';
import classes from './NewCommentForm.module.css';

const NewCommentForm = (props) => {
  const commentTextRef = useRef();

  const { sendRequest, status, error } = useHttp(addComment);
  const isSaving = status === 'pending';

  const { onAddedComment } = props;

  // Clear the box only once the comment is actually saved; on failure the
  // text stays so it can be sent again.
  useEffect(() => {
    if (status === 'completed' && !error) {
      commentTextRef.current.value = '';
      onAddedComment();
    }
  }, [status, error, onAddedComment]);

  const submitFormHandler = (event) => {
    event.preventDefault();

    const enteredText = commentTextRef.current.value.trim();

    if (isSaving || enteredText === '') {
      return;
    }

    sendRequest({ commentData: { text: enteredText }, quoteId: props.quoteId });
  };

  return (
    <Card>
      <form className={classes.form} onSubmit={submitFormHandler}>
        {isSaving && (
          <div className={classes.loading}>
            <LoadingSpinner />
          </div>
        )}
        {error && (
          <p className={classes.error} role='alert'>
            {error}
          </p>
        )}
        <div className={classes.control}>
          <label htmlFor='comment'>Your Comment</label>
          <textarea
            id='comment'
            rows='5'
            ref={commentTextRef}
            maxLength={MAX_TEXT_LENGTH}
            required
          ></textarea>
        </div>
        <div className={classes.actions}>
          <button className='btn' disabled={isSaving}>
            {isSaving ? 'Saving…' : 'Add Comment'}
          </button>
        </div>
      </form>
    </Card>
  );
};

export default NewCommentForm;
