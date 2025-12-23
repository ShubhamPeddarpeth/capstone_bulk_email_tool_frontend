import { useDispatch, useSelector } from 'react-redux';
import { fetchGroups, sendBulkMail } from '../emailSlice';

export const useBulkEmail = () => {
  const dispatch = useDispatch();
  const { groups, loading, error } = useSelector((state) => state.email);

  const loadGroups = () => {
    return dispatch(fetchGroups());
  };

  const sendEmail = (payload) => {
    return dispatch(sendBulkMail(payload)).unwrap();
  };

  return { groups, loadGroups, sendEmail, loading, error };
};
