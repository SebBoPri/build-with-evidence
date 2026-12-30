import { useId, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { cn } from "@/lib/utils";

export type DocumentReaderPage = {
  src: string;
  width: number;
  height: number;
  alt: string;
};

export type DocumentReaderDocument = {
  /** Short name shown on the switcher. */
  label: string;
  /** Full name shown in the larger view. */
  title: string;
  pages: readonly DocumentReaderPage[];
};

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-personal-cobalt";

const controlClass = cn(
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-personal-line bg-personal-paper px-4 text-xs font-medium text-personal-ink transition-colors hover:border-personal-cobalt hover:text-personal-cobalt disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-personal-line disabled:hover:text-personal-ink",
  focusRing,
);

function PageImage({
  page,
  pageNumber,
  pageCount,
  loading,
}: {
  page: DocumentReaderPage;
  pageNumber: number;
  pageCount: number;
  loading: "eager" | "lazy";
}) {
  return (
    <img
      src={page.src}
      alt={`Page ${pageNumber} of ${pageCount}. ${page.alt}`}
      width={page.width}
      height={page.height}
      loading={loading}
      decoding="async"
      className="block h-auto w-full"
    />
  );
}

function ReaderControls({
  pageIndex,
  pageCount,
  onPrevious,
  onNext,
  className,
}: {
  pageIndex: number;
  pageCount: number;
  onPrevious: () => void;
  onNext: () => void;
  className?: string;
}) {
  return (
    <div className={cn("flex items-center justify-between gap-3", className)}>
      <button
        type="button"
        aria-label="Previous page"
        onClick={onPrevious}
        disabled={pageIndex === 0}
        className={controlClass}
      >
        <ChevronLeft aria-hidden="true" size={16} />
        Previous
      </button>
      <button
        type="button"
        aria-label="Next page"
        onClick={onNext}
        disabled={pageIndex === pageCount - 1}
        className={controlClass}
      >
        Next
        <ChevronRight aria-hidden="true" size={16} />
      </button>
    </div>
  );
}

export function DocumentReader({
  title,
  description,
  documents,
}: {
  title: string;
  description: string;
  documents: readonly DocumentReaderDocument[];
}) {
  const [documentIndex, setDocumentIndex] = useState(0);
  const [pageIndex, setPageIndex] = useState(0);
  const [largeViewOpen, setLargeViewOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const dialogTitleId = useId();
  const dialogId = useId();
  const tabsId = useId();
  const panelId = useId();
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const activeDocument = documents[documentIndex] ?? documents[0];
  const pages = activeDocument?.pages ?? [];
  const currentPage = pages[pageIndex] ?? pages[0];

  if (!activeDocument || !currentPage) return null;

  const hasTabs = documents.length > 1;
  const showDocument = (index: number) => {
    setDocumentIndex(index);
    setPageIndex(0);
  };

  const showPreviousPage = () => {
    setPageIndex((current) => Math.max(0, current - 1));
  };
  const showNextPage = () => {
    setPageIndex((current) => Math.min(pages.length - 1, current + 1));
  };
  const openLargeView = () => {
    setLargeViewOpen(true);
    if (dialogRef.current && !dialogRef.current.open) {
      dialogRef.current.showModal();
    }
  };
  const closeLargeView = () => {
    dialogRef.current?.close();
  };

  return (
    <section
      id="continued-reading"
      aria-labelledby={titleId}
      className="scroll-mt-36 border-t border-hairline pt-10 md:pt-14"
    >
      <div className="grid gap-8 md:grid-cols-12 md:gap-16">
        <div className="md:col-span-4">
          <p className="label-mono text-case-highlight">Continued reading</p>
          <h2
            id={titleId}
            className="mt-4 text-2xl font-semibold leading-tight tracking-[-0.025em] text-foreground md:text-3xl"
          >
            {title}
          </h2>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
            {description}
          </p>
        </div>

        <div className="min-w-0 md:col-span-8">
          <div className="overflow-hidden rounded-2xl border border-personal-line bg-personal-soft">
            {hasTabs ? (
              <div
                role="tablist"
                aria-label="Choose a document"
                className="flex flex-wrap gap-2 border-b border-personal-line bg-personal-paper px-4 py-3"
              >
                {documents.map((document, index) => {
                  const selected = index === documentIndex;
                  return (
                    <button
                      key={document.label}
                      ref={(node) => {
                        tabRefs.current[index] = node;
                      }}
                      type="button"
                      role="tab"
                      id={`${tabsId}-${index}`}
                      aria-selected={selected}
                      aria-controls={panelId}
                      tabIndex={selected ? 0 : -1}
                      onClick={() => showDocument(index)}
                      onKeyDown={(event) => {
                        if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
                        event.preventDefault();
                        const step = event.key === "ArrowRight" ? 1 : -1;
                        const next = (index + step + documents.length) % documents.length;
                        showDocument(next);
                        tabRefs.current[next]?.focus();
                      }}
                      className={cn(
                        "inline-flex min-h-11 items-center gap-2 rounded-full border px-4 text-xs font-medium transition-colors",
                        focusRing,
                        selected
                          ? "border-personal-ink bg-personal-ink text-personal-paper"
                          : "border-personal-line bg-personal-paper text-personal-ink hover:border-personal-cobalt hover:text-personal-cobalt",
                      )}
                    >
                      {document.label}
                      <span className="font-mono text-[0.6875rem] opacity-70">
                        {document.pages.length} pages
                      </span>
                    </button>
                  );
                })}
              </div>
            ) : null}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-personal-line bg-personal-paper px-4 py-3">
              <p
                aria-live="polite"
                aria-atomic="true"
                className="font-mono text-xs text-personal-muted"
              >
                Page {pageIndex + 1} / {pages.length}
              </p>
              <button
                type="button"
                aria-haspopup="dialog"
                aria-controls={dialogId}
                onClick={openLargeView}
                className={cn(controlClass, "min-h-10 px-3.5")}
              >
                <Expand aria-hidden="true" size={15} />
                Open larger view
              </button>
            </div>

            <div
              id={panelId}
              {...(hasTabs ? { role: "tabpanel", "aria-labelledby": `${tabsId}-${documentIndex}` } : {})}
              className="p-3 sm:p-5 md:p-6"
            >
              <div className="overflow-hidden bg-personal-paper shadow-sm">
                <PageImage
                  key={currentPage.src}
                  page={currentPage}
                  pageNumber={pageIndex + 1}
                  pageCount={pages.length}
                  loading="lazy"
                />
              </div>
            </div>

            <ReaderControls
              pageIndex={pageIndex}
              pageCount={pages.length}
              onPrevious={showPreviousPage}
              onNext={showNextPage}
              className="border-t border-personal-line bg-personal-paper px-4 py-3"
            />
          </div>
          <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
            Read the full documents here, with no download needed.
          </p>
        </div>
      </div>

      <dialog
        ref={dialogRef}
        id={dialogId}
        aria-labelledby={dialogTitleId}
        onClose={() => setLargeViewOpen(false)}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft") {
            event.preventDefault();
            showPreviousPage();
          } else if (event.key === "ArrowRight") {
            event.preventDefault();
            showNextPage();
          }
        }}
        className="m-auto h-[100dvh] max-h-none w-full max-w-none overflow-hidden bg-personal-paper p-0 text-personal-ink backdrop:bg-personal-ink/70 sm:h-auto sm:max-h-[94dvh] sm:w-[min(94vw,72rem)] sm:rounded-2xl sm:border sm:border-personal-line sm:shadow-2xl"
      >
        {largeViewOpen ? (
          <div className="flex h-full max-h-[100dvh] flex-col sm:max-h-[94dvh]">
            <div className="flex shrink-0 items-center justify-between gap-4 border-b border-personal-line px-4 py-3 sm:px-5">
              <div className="min-w-0">
                <p className="label-mono">Continued reading</p>
                <h2 id={dialogTitleId} className="mt-1 truncate text-base font-semibold">
                  {activeDocument.title}
                </h2>
                <p
                  aria-live="polite"
                  aria-atomic="true"
                  className="mt-1 font-mono text-[0.6875rem] text-personal-muted"
                >
                  Page {pageIndex + 1} / {pages.length}
                </p>
              </div>
              <button
                type="button"
                aria-label="Close larger view"
                onClick={closeLargeView}
                className={cn(controlClass, "size-11 shrink-0 px-0")}
              >
                <X aria-hidden="true" size={18} />
              </button>
            </div>

            <div className="min-h-0 flex-1 overflow-auto bg-personal-soft p-3 sm:p-6">
              <div className="mx-auto max-w-5xl overflow-hidden bg-personal-paper shadow-sm">
                <PageImage
                  key={`large-${currentPage.src}`}
                  page={currentPage}
                  pageNumber={pageIndex + 1}
                  pageCount={pages.length}
                  loading="eager"
                />
              </div>
            </div>

            <ReaderControls
              pageIndex={pageIndex}
              pageCount={pages.length}
              onPrevious={showPreviousPage}
              onNext={showNextPage}
              className="shrink-0 border-t border-personal-line bg-personal-paper px-4 py-3 sm:px-5"
            />
          </div>
        ) : null}
      </dialog>
    </section>
  );
}
