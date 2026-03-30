export default function UnOrderList() {
    return (
        <>
            <ul>
                <li>Stands for <strong>Hyper Text Markup Language</strong></li>
                <li>Lots of Tags
                    <ul>
                        <li>Boilerplate
                            <BoilerplateList />
                        </li>
                        <li>Headings</li>
                        <li>Paragraph</li>
                        <li><em>em</em></li>
                        <li><strong>strong</strong></li>
                    </ul>
                </li>
            </ul>
        </>
    );
}

function BoilerplateList() {
    return (
        <>
            <ol>
                <li>Doctype</li>
                <li>HTML</li>
                <li>Head
                    <ol>
                        <li>Title</li>
                    </ol>
                </li>
                <li>Body</li>
            </ol>
        </>
    );
}