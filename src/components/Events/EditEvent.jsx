import { Link, useNavigate } from "react-router-dom";

import Modal from "../UI/Modal.jsx";
import EventForm from "./EventForm.jsx";
import { useParams } from "react-router-dom";
import { useMutation, useQuery } from "@tanstack/react-query";
import { fetchEvent, queryClient, updateEvent } from "../../utils/http.js";
import LoadingIndicator from "../UI/LoadingIndicator.jsx";
import ErrorBlock from "../UI/ErrorBlock.jsx";

export default function EditEvent() {
  const navigate = useNavigate();
  const { id } = useParams();

  const {
    data: eventDetails,
    isLoading: isEventDetailsLoading,
    isError: isEventDetailsError,
    error: eventDetailsError
  } = useQuery({
    queryKey: ["event", id],
    queryFn: ({ signal }) => fetchEvent({ signal: signal, id: id })
  });

  const {mutate: updateEventMutate} = useMutation({
    mutationFn: ({ id, formData }) => updateEvent({ id, event: formData }),
    onMutate: () => {
      queryClient.resetQueries(["event", id]);
    }
  });

  function handleSubmit(formData) {
    updateEventMutate({ id, formData });
    navigate("../");
  }

  function handleClose() {
    navigate("../");
  }

  return (
    <Modal onClose={handleClose}>
      {isEventDetailsLoading ? (
        <LoadingIndicator />
      ) : isEventDetailsError ? (
        <ErrorBlock
          title="An error occurred"
          message={eventDetailsError.message || "Unable to load event details."}
        />
      ) : (
        <EventForm inputData={eventDetails} onSubmit={handleSubmit}>
          <Link to="../" className="button-text">
            Cancel
          </Link>
          <button type="submit" className="button">
            Update
          </button>
        </EventForm>
      )}
    </Modal>
  );
}
