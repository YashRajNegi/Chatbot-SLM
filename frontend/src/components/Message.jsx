function Message({ text, sender }) {
  if (sender === "user") {
    return (
      <div className="message user">
        <div className="message-text">{text}</div>
      </div>
    );
  }

  // For bot messages, render as rich text with formatting
  const renderFormattedText = (text) => {
    // Simple markdown-like parsing for basic formatting
    let formattedText = text;
    
    // Convert headings (## Heading or ### Heading)
    formattedText = formattedText.replace(/^###?\s(.+)$/gm, (match, p1) => {
      const level = match.startsWith('###') ? 'h3' : 'h2';
      const emoji = level === 'h3' ? '🟢' : '🧠';
      return `<${level}>${emoji} ${p1.trim()}</${level}>`;
    });
    
    // Convert bullet points (* item or - item)
    formattedText = formattedText.replace(/^[\*\-]\s(.+)$/gm, '<li>$1</li>');
    
    // Wrap consecutive list items
    formattedText = formattedText.replace(/(<li>.*<\/li>)(\s*<li>.*<\/li>)*/g, '$1<ul>$2</ul>');
    
    // Convert code blocks (`code` or inline `code`)
    formattedText = formattedText.replace(/`([^`]+)`/g, '<code>$1</code>');
    
    return formattedText;
  };

  return (
    <div className="message bot">
      <div 
        className="message-text" 
        dangerouslySetInnerHTML={{ __html: renderFormattedText(text) }}
      />
    </div>
  );
}

export default Message;