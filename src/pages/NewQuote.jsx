import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import QuoteForm from '../components/quotes/QuoteForm';
import useHttp from '../hooks/use-http';
import { addQuote } from '../lib/api';

const NewQuote = () => {
  const { sendRequest, status, error } = useHttp(addQuote);
  const navigate = useNavigate();

  // Leave for the list only once the quote is actually saved; on failure
  // stay here so the form keeps what was typed and can show the error.
  useEffect(() => {
    if (status === 'completed' && !error) {
      navigate('/quotes');
    }
  }, [status, error, navigate]);

  const addQuoteHandler = (quoteData) => {
    sendRequest(quoteData);
  };

  return (
    <QuoteForm
      isLoading={status === 'pending'}
      error={error}
      onAddQuote={addQuoteHandler}
    />
  );
};

export default NewQuote;
