export class DocumentType {
    documentTypeGuid?: any;
    name?: string;
    isRequired: boolean = false;
    status?: 'Active' | 'Inactive' | 'Archived';
    lastModified: Date = new Date();
}
