import { SanitizedRecognition } from '../../interfaces/sanitized-config';
import { skeleton } from '../../utils';

const RecognitionCard = ({
  recognitions,
  loading,
}: {
  recognitions: SanitizedRecognition[];
  loading: boolean;
}) => (
  <div className="card shadow-lg card-sm bg-base-100">
    <div className="card-body">
      <div className="mx-3">
        <h5 className="card-title">
          {loading ? (
            skeleton({ widthCls: 'w-40', heightCls: 'h-8' })
          ) : (
            <span className="text-base-content opacity-70">
              Honors &amp; Recognition
            </span>
          )}
        </h5>
      </div>
      <ol className="relative border-l border-base-300 my-2 mx-4 text-base-content">
        {recognitions.map((recognition, index) => (
          <li key={index} className="mb-5 ml-4 last:mb-0">
            <div
              className="absolute w-2 h-2 bg-base-300 rounded-full border border-base-300 mt-1.5"
              style={{ left: '-4.5px' }}
              aria-hidden="true"
            />
            {loading ? (
              <div className="space-y-2">
                {skeleton({ widthCls: 'w-5/12', heightCls: 'h-4' })}
                {skeleton({ widthCls: 'w-8/12', heightCls: 'h-4' })}
                {skeleton({ widthCls: 'w-full', heightCls: 'h-3' })}
              </div>
            ) : (
              <>
                {recognition.date && (
                  <div className="my-0.5 text-xs">{recognition.date}</div>
                )}
                <h3 className="font-medium">{recognition.title}</h3>
                {recognition.description && (
                  <p className="mt-1 text-sm">{recognition.description}</p>
                )}
                {!!recognition.links?.length && (
                  <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-xs">
                    {recognition.links.map((link) => (
                      <a
                        key={link.url}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="link link-hover"
                      >
                        {link.label}
                      </a>
                    ))}
                  </div>
                )}
              </>
            )}
          </li>
        ))}
      </ol>
    </div>
  </div>
);

export default RecognitionCard;
