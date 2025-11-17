import { Resource, ResourceType } from '../../types/resource';
import { VideoEmbed } from '../embeds/VideoEmbed';
import { PDFEmbed } from '../embeds/PDFEmbed';
import { AudioEmbed } from '../embeds/AudioEmbed';
import styles from './ResourceCard.module.css';

interface ResourceCardProps {
  resource: Resource;
  variant: 'full' | 'featured';
}

const getTypeTagColor = (type: ResourceType): string => {
  switch (type) {
    case ResourceType.VIDEO:
      return styles.typeVideo;
    case ResourceType.PDF:
      return styles.typePdf;
    case ResourceType.ARTICLE:
      return styles.typeArticle;
    case ResourceType.AUDIO:
      return styles.typeAudio;
    case ResourceType.PODCAST:
      return styles.typePodcast;
    default:
      return '';
  }
};

const getTypeIcon = (type: ResourceType): string => {
  switch (type) {
    case ResourceType.VIDEO:
      return '🎥';
    case ResourceType.PDF:
      return '📄';
    case ResourceType.ARTICLE:
      return '📰';
    case ResourceType.AUDIO:
      return '🎵';
    case ResourceType.PODCAST:
      return '🎙️';
    default:
      return '';
  }
};

export const ResourceCard = ({ resource, variant }: ResourceCardProps) => {
  const renderEmbed = () => {
    const embedUrl = resource.embedUrl || resource.url;

    switch (resource.type) {
      case ResourceType.VIDEO:
        return <VideoEmbed url={embedUrl} title={resource.title} />;
      case ResourceType.PDF:
        return <PDFEmbed url={embedUrl} title={resource.title} />;
      case ResourceType.AUDIO:
        return <AudioEmbed url={embedUrl} title={resource.title} type="audio" />;
      case ResourceType.PODCAST:
        return <AudioEmbed url={embedUrl} title={resource.title} type="podcast" />;
      case ResourceType.ARTICLE:
        return (
          <div className={styles.articleEmbed}>
            <a
              href={resource.url}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.articleLink}
            >
              Read Article →
            </a>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <article className={`${styles.resourceCard} ${styles[variant]}`}>
      <div className={styles.header}>
        <div className={styles.titleRow}>
          <h3 className={styles.title}>{resource.title}</h3>
          <span className={`${styles.typeTag} ${getTypeTagColor(resource.type)}`}>
            <span className={styles.typeIcon}>{getTypeIcon(resource.type)}</span>
            <span className={styles.typeText}>{resource.type}</span>
          </span>
        </div>
        {resource.duration && (
          <span className={styles.duration}>{resource.duration}</span>
        )}
      </div>
      
      <p className={styles.description}>{resource.description}</p>
      
      {variant === 'full' && (
        <div className={styles.embedContainer}>
          {renderEmbed()}
        </div>
      )}
    </article>
  );
};
