type PlaceholderPageProps = {
    title: string;
};

function PlaceholderPage({ title }: PlaceholderPageProps) {
    return (
        <section className="page" aria-labelledby="page-title">
            <div className="container">
                <h1 id="page-title">{title}</h1>
                <p>This page is coming soon.</p>
            </div>
        </section>
    );
}

export default PlaceholderPage;
