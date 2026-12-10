import { getUpcomingEvents } from "../../eventsData";
import EventsCard from "../eventsCard";
import "./index.scss";

const EventsPreview = () => {
  const upcomingEvents = getUpcomingEvents().slice(0, 3);

  return (
    <section className="events-preview">
      <div className="header">
        <span className="eyebrow">Upcoming events</span>
        <h2>
          Hear us <span>Play Together</span>
        </h2>
        <p>
          There are always new opportunities to see us perform. Come along and
          support our musicians.
        </p>
      </div>
      {upcomingEvents.length > 0 ? (
        <div className="events-preview__card-container">
          {upcomingEvents.map((event) => (
            <EventsCard key={event.id} {...event} />
          ))}
        </div>
      ) : (
        <p className="events-preview__empty">
          We don't have any upcoming events at the moment. Please check back
          soon!
        </p>
      )}
    </section>
  );
};

export default EventsPreview;
