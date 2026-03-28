import { Link, Outlet } from "react-router-dom";

import Header from "../Header.jsx";
import { useMutation, useQuery } from "@tanstack/react-query";
import { deleteEvent, fetchEvent, queryClient } from "../../utils/http.js";
import LoadingIndicator from "../UI/LoadingIndicator.jsx";
import ErrorBlock from "../UI/ErrorBlock.jsx";
import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";
import Modal from "../UI/Modal.jsx";

export default function EventDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [openDeleteConfirmation, setOpenDeleteConfirmation] = useState(false);

  const {
    data: eventDetails,
    isLoading: isEventDetailsLoading,
    isError: isEventDetailsError,
    error: eventDetailsError
  } = useQuery({
    queryKey: ["event", id],
    queryFn: ({ signal }) => fetchEvent({ signal: signal, id: id })
  });

  const {
    mutate: deleteEventMutate,
    isPending: isDeleteEventLoading,
    isError: isDeleteEventError,
    error: deleteEventError
  } = useMutation({
    mutationFn: ({ id }) => deleteEvent({ id: id }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["events"] });
      navigate(`../`);
    }
  });

  const handleOpenDeleteConfirmation = () => {
    setOpenDeleteConfirmation(true);
  };

  const handleCloseDeleteConfirmation = () => {
    setOpenDeleteConfirmation(false);
  };

  const handleDeleteEvent = () => {
    deleteEventMutate({ id });
  };

  if (isEventDetailsLoading) {
    return <LoadingIndicator />;
  }

  if (isEventDetailsError) {
    return (
      <ErrorBlock
        title="An error occurred"
        message={
          eventDetailsError.info?.message || "Failed to fetch event details"
        }
      />
    );
  }

  return (
    <>
      {openDeleteConfirmation && (
        <Modal onClose={handleCloseDeleteConfirmation}>
          <h2>Are you sure?</h2>
          <p>
            Do you really want to delete this event? This action cannot be
            undone.
          </p>
          <div className="Form-actions">
            {isDeleteEventLoading && "Delete in progress..."}
            {!isDeleteEventLoading && (
              <>
                <button onClick={handleDeleteEvent} className="button-text">
                  Yes, delete
                </button>
                <button
                  onClick={handleCloseDeleteConfirmation}
                  className="button"
                >
                  No, keep it
                </button>
              </>
            )}
            {isDeleteEventError && (
              <ErrorBlock
                title="An error occurred"
                message={
                  deleteEventError.info?.message || "Failed to delete the event"
                }
              />
            )}
          </div>
        </Modal>
      )}
      <Outlet />
      <Header>
        <Link to="/events" className="nav-item">
          View all Events
        </Link>
      </Header>
      <article id="event-details">
        <header>
          <h1>{eventDetails?.title}</h1>
          <nav>
            <button onClick={handleOpenDeleteConfirmation}>Delete</button>
            <Link to="edit">Edit</Link>
          </nav>
        </header>
        <div id="event-details-content">
          <img src={`http://localhost:3000/${eventDetails?.image}`} alt="" />
          <div id="event-details-info">
            <div>
              <p id="event-details-location">{eventDetails?.location}</p>
              <time dateTime={`Todo-DateT$Todo-Time`}>
                {eventDetails?.date
                  ? new Date(eventDetails.date).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "short",
                      day: "numeric"
                    })
                  : ""}{" "}
                @ {eventDetails?.time}
              </time>
            </div>
            <p id="event-details-description">{eventDetails?.description}</p>
          </div>
        </div>
      </article>
    </>
  );
}
